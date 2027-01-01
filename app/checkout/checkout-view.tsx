"use client";

import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";
import { Message } from "@/components/message";
import type { Cart } from "@/lib/cart";
import { useCart } from "@/lib/use-cart";
import { createCheckoutSession } from "./actions";

const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripe = key?.startsWith("pk_test_") ? loadStripe(key) : null;

export function CheckoutView() {
  const lines = useCart();
  if (!lines) return <p className="wrap py-16">Loading checkout…</p>;
  if (!lines.length) return <Message title="Your cart is empty">Add something before you check out.</Message>;

  const cart = Object.fromEntries(lines.map((l) => [l.product.slug, l.quantity]));
  // Next.js keeps visited pages mounted, so the key starts a new session when the cart changes.
  return <StripeCheckout key={JSON.stringify(cart)} cart={cart} />;
}

function StripeCheckout({ cart }: { cart: Cart }) {
  const [error, setError] = useState(stripe ? "" : "Stripe test keys are not set up yet. See the README.");
  const [options] = useState(() => ({
    fetchClientSecret: async () => {
      const result = await createCheckoutSession(cart).catch(() => ({
        error: "Checkout could not start. Please try again.",
      }));
      if ("clientSecret" in result) return result.clientSecret;
      setError(result.error);
      throw new Error(result.error);
    },
  }));

  if (error)
    return (
      <Message title="Checkout is unavailable" href="/cart" action="Back to cart">
        {error}
      </Message>
    );

  return (
    <div className="wrap py-12">
      <h1 className="text-5xl">Checkout</h1>
      <p className="mt-4 mb-8">
        Test mode: pay with card 4242 4242 4242 4242, any future date and any CVC.
      </p>
      <EmbeddedCheckoutProvider stripe={stripe} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
