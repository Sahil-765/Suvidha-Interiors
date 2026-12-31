"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Clear any prior admin session when opening the login page
  useEffect(() => {
    fetch("/api/admin/login", { method: "DELETE" }).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(payload.error ?? "Invalid email or password.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">Staff portal</p>
      <h1 className="mt-2 font-heading text-3xl text-ink">Sign in to Suvidha Admin</h1>
      <p className="mt-2 text-sm text-ink/75">
        Only approved staff accounts can sign in. Public sign-up is disabled.
      </p>

      {!configured && (
        <div className="mt-6 border border-brass bg-linen p-4 text-sm text-ink">
          Supabase is not configured yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and <code>SUPABASE_SERVICE_ROLE_KEY</code> in{" "}
          <code>.env.local</code>, then run <code>supabase/migrations/001_initial_schema.sql</code>.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 border border-hairline bg-white p-6">
        <div>
          <label htmlFor="admin-email" className="block text-sm font-medium text-ink">
            Staff email
          </label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-base text-ink focus:border-deep-brass focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="block text-sm font-medium text-ink">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-base text-ink focus:border-deep-brass focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !configured}
          className="min-h-[44px] w-full bg-brass px-5 text-sm font-medium text-ink hover:bg-sandstone disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <Link
        href="/"
        className="mt-6 inline-flex min-h-[44px] items-center text-sm text-deep-brass hover:text-ink"
      >
        ← Return to public site
      </Link>
    </div>
  );
}
