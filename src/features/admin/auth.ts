import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "./session-token";

export interface AdminSession {
  configured: boolean;
  userId: string | null;
  email: string | null;
}

/**
 * Verifies the HMAC-signed httpOnly admin session cookie locally in <1ms
 * without extra Supabase Auth/Postgres round-trips on every request.
 */
export async function getAdminSession(): Promise<AdminSession> {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  if (!configured) {
    return { configured: false, userId: null, email: null };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const payload = verifyAdminSessionToken(token);

  if (!payload) {
    return { configured: true, userId: null, email: null };
  }

  return {
    configured: true,
    userId: payload.userId,
    email: payload.email,
  };
}
