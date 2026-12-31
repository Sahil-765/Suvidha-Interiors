import { redirect } from "next/navigation";
import type { AdminListItem } from "@/app/api/admin/admins/route";
import { AdminDashboard } from "@/features/admin/AdminDashboard";
import { getAdminSession } from "@/features/admin/auth";
import { getPublishedProjects } from "@/features/portfolio/queries";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Enquiry } from "@/types/database";

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session.configured || !session.userId) {
    redirect("/admin/login");
  }

  const adminClient = createSupabaseAdminClient();

  // Single parallel batch (no sequential waterfalls)
  const [enquiriesRes, projects, adminsRes, usersRes] = await Promise.all([
    adminClient
      ? adminClient
          .from("enquiries")
          .select("id, name, phone, email, service, message, status, created_at")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    getPublishedProjects(),
    adminClient
      ? adminClient
          .from("admins")
          .select("user_id, role, created_at")
          .order("created_at", { ascending: true })
      : Promise.resolve({ data: [] }),
    adminClient
      ? adminClient.auth.admin.listUsers({ perPage: 50 })
      : Promise.resolve({ data: { users: [] } }),
  ]);

  const enquiries = (enquiriesRes.data as Enquiry[]) ?? [];
  const adminRows = adminsRes.data ?? [];
  const emailById = new Map<string, string>();
  for (const u of usersRes.data?.users ?? []) {
    emailById.set(u.id, u.email ?? "Unknown");
  }

  const admins: AdminListItem[] = adminRows.map((row) => ({
    user_id: row.user_id,
    email: emailById.get(row.user_id) ?? "Unknown",
    role: row.role,
    created_at: row.created_at,
  }));

  return (
    <AdminDashboard
      currentUserId={session.userId}
      staffEmail={session.email ?? "Staff"}
      initialEnquiries={enquiries}
      initialUploadedProjects={projects}
      initialAdmins={admins}
    />
  );
}
