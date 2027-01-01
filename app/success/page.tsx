import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";
import { Message } from "@/components/message";
import { formatPrice } from "@/lib/products";
import { getStripe } from "@/lib/stripe";
import { ClearCart } from "./clear-cart";

export const metadata: Metadata = { title: "Order" };

export default function SuccessPage({ searchParams }: PageProps<"/success">) {
  return (
    <Suspense fallback={<p className="wrap py-16">Checking your order…</p>}>
      <OrderStatus searchParams={searchParams} />
    </Suspense>
  );
}

async function OrderStatus({ searchParams }: Pick<PageProps<"/success">, "searchParams">) {
  const { session_id: id } = await searchParams;
  await io(); // Stripe reads the clock, which Next.js does not allow while prerendering.
  const session =
    typeof id === "string"
      ? await getStripe()?.checkout.sessions.retrieve(id).catch((error) => {
          console.error("Could not look up the Stripe checkout session", error);
        })
      : undefined;

  if (!session)
    return <Message title="Order not found">We couldn’t find an order for this link.</Message>;
  if (session.status !== "complete")
    return (
      <Message title="Payment not finished" href="/checkout" action="Return to checkout">
        Your payment didn’t go through. Your cart is still here.
      </Message>
    );
  return (
    <>
      <ClearCart />
      <Message title="Thank you">
        Your test order for {formatPrice(session.amount_total ?? 0)} went through. Time to put the kettle on.
      </Message>
    </>
  );
}
