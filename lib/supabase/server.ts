import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/**
 * Service-role Supabase client. Server-only (enforced by the `server-only`
 * import above — any accidental client-component import fails the build).
 * Bypasses RLS, so every table that isn't buyer-scoped relies on this being
 * the *only* way in. Never expose SUPABASE_SERVICE_ROLE_KEY as NEXT_PUBLIC_*.
 */
export function createServiceClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY env vars. See SETUP.md."
    );
  }

  return createClient<Database>(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
