import "server-only";
import Stripe from "stripe";

let _stripe: Stripe | null = null;

/** Lazily-initialized Stripe client. Throws with a clear message if the key
 * isn't set yet — expected until the Stripe account exists (see SETUP.md). */
export function getStripe(): Stripe {
  if (_stripe) return _stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. A Stripe account must be created first — see SETUP.md."
    );
  }
  _stripe = new Stripe(key, { apiVersion: "2024-11-20.acacia" as any });
  return _stripe;
}
