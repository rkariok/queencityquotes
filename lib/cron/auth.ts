import "server-only";
import { NextRequest } from "next/server";

/** Vercel Cron sends this header on scheduled invocations; also accepts a
 * bearer token for manual/testing invocation. Keeps these routes from being
 * publicly triggerable (they touch PII/billing-adjacent state). */
export function isAuthorizedCronRequest(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false; // fail closed if not configured — see SETUP.md
  const auth = req.headers.get("authorization");
  return auth === `Bearer ${secret}`;
}
