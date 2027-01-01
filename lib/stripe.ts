import "server-only";
import Stripe from "stripe";

/** Null unless a test key is set. This is a public demo, so live keys are refused. */
export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  return key && /^(sk|rk)_test_/.test(key) ? new Stripe(key) : null;
}
