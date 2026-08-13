import "server-only";
import { cookies } from "next/headers";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { Database } from "./types";

/**
 * Auth-aware Supabase client (anon key + cookies), for the buyer portal.
 * Respects RLS — use this for buyer-scoped reads/writes (their own
 * buyers/buyer_filters rows), never for service-role-only tables.
 * `cookies()` is async as of Next.js 15+, so this factory is too; uses the
 * current getAll/setAll cookie API (the per-cookie get/set/remove shape is
 * deprecated in @supabase/ssr).
 */
export async function createAuthServerClient() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY env vars. See SETUP.md.");
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // called from a Server Component — ignored, middleware refreshes the session
        }
      },
    },
  });
}
