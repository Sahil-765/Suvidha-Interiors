import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/features/admin/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const createAdminSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const deleteAdminSchema = z.object({
  userId: z.string().uuid("Invalid admin user ID"),
});

export interface AdminListItem {
  user_id: string;
  email: string;
  role: string;
  created_at: string;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const [{ data: adminRows, error: adminErr }, { data: usersData, error: usersErr }] =
    await Promise.all([
      adminClient.from("admins").select("user_id, role, created_at").order("created_at", { ascending: true }),
      adminClient.auth.admin.listUsers({ perPage: 200 }),
    ]);

  if (adminErr || usersErr) {
    return NextResponse.json(
      { error: adminErr?.message ?? usersErr?.message ?? "Failed to load admins" },
      { status: 500 }
    );
  }

  const emailById = new Map<string, string>();
  for (const user of usersData.users) {
    emailById.set(user.id, user.email ?? "Unknown");
  }

  const admins: AdminListItem[] = (adminRows ?? []).map((row) => ({
    user_id: row.user_id,
    email: emailById.get(row.user_id) ?? "Unknown",
    role: row.role,
    created_at: row.created_at,
  }));

  return NextResponse.json({ admins });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid admin details" },
      { status: 400 }
    );
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const { email, password } = parsed.data;
  const role = "editor";

  // Create Auth user (auto-confirmed so they can sign in immediately)
  const { data: created, error: createErr } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (createErr || !created.user) {
    return NextResponse.json(
      { error: createErr?.message ?? "Could not create staff user" },
      { status: 400 }
    );
  }

  const { error: insertErr } = await adminClient.from("admins").insert({
    user_id: created.user.id,
    role,
  });

  if (insertErr) {
    return NextResponse.json({ error: insertErr.message }, { status: 500 });
  }

  return NextResponse.json(
    {
      admin: {
        user_id: created.user.id,
        email: created.user.email ?? email,
        role,
        created_at: new Date().toISOString(),
      },
    },
    { status: 201 }
  );
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = deleteAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
  }

  if (parsed.data.userId === session.userId) {
    return NextResponse.json(
      { error: "You cannot delete your own currently signed-in admin account." },
      { status: 400 }
    );
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const { error: delAdminErr } = await adminClient
    .from("admins")
    .delete()
    .eq("user_id", parsed.data.userId);

  if (delAdminErr) {
    return NextResponse.json({ error: delAdminErr.message }, { status: 500 });
  }

  // Also remove Auth user so they can no longer authenticate
  await adminClient.auth.admin.deleteUser(parsed.data.userId).catch(() => {});

  return NextResponse.json({ ok: true });
}
