import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/** Anon-key client for public reads (trades/budget_bands/trade_pricing/
 * served_areas all have public SELECT policies) — no cookies/session needed,
 * safe to use in any server component. */
export function createPublicClient() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY env vars. See SETUP.md.");
  }
  return createClient<Database>(url, anonKey, { auth: { persistSession: false } });
}

export async function getTradeWithBands(slug: string) {
  const supabase = createPublicClient();
  const { data: trade } = await supabase.from("trades").select("*").eq("slug", slug).single();
  if (!trade) return null;
  const { data: bands } = await supabase
    .from("budget_bands")
    .select("id, band_label, sort_order")
    .eq("trade_id", trade.id)
    .order("sort_order", { ascending: true });
  return { trade, bands: bands ?? [] };
}
