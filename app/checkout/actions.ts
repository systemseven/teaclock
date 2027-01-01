"use server";

import { headers } from "next/headers";
import { toLines } from "@/lib/cart";
import { getStripe } from "@/lib/stripe";

export async function createCheckoutSession(
  cart: unknown,
): Promise<{ clientSecret: string } | { error: string }> {
  const stripe = getStripe();
  if (!stripe) return { error: "Stripe test keys are not set up yet. See the README." };

  // Prices come from the catalog, never from the browser.
  const lines = toLines(cart);
  if (!lines.length) return { error: "Your cart is empty." };

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded_page",
      mode: "payment",
      line_items: lines.map(({ product, quantity }) => ({
        quantity,
        price_data: {
          currency: "usd",
          unit_amount: product.price,
          product_data: { name: product.name, description: product.summary },
        },
      })),
      return_url: `${(await headers()).get("origin")}/success?session_id={CHECKOUT_SESSION_ID}`,
    });
    if (session.client_secret) return { clientSecret: session.client_secret };
  } catch (error) {
    console.error("Could not create a Stripe checkout session", error);
  }
  return { error: "Checkout could not start. Please try again." };
}
