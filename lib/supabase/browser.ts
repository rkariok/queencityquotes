import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./types";

/** Anon-key Supabase client for client components (buyer portal auth forms). */
export function createBrowserSupabaseClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
