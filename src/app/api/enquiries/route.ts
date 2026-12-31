import { NextResponse } from "next/server";
import { enquirySchema } from "@/features/enquiry/schema";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

// Simple per-instance rate limiter (5 enquiries per 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || entry.resetAt < now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes or call our studio." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid form fields." },
      { status: 400 }
    );
  }

  // Honeypot check
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const supabase = createSupabaseAdminClient();
  if (supabase) {
    const { error } = await supabase.from("enquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email ?? "",
      service: parsed.data.service,
      message: parsed.data.message ?? "",
      status: "new",
    });

    if (error) {
      console.error("Supabase enquiry insert failed:", error);
      return NextResponse.json(
        { error: "Could not save enquiry right now. Please call us directly." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
