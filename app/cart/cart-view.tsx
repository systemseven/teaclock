"use client";

import Link from "next/link";
import { Message } from "@/components/message";
import { ProductArt } from "@/components/product-art";
import { QuantitySelect } from "@/components/quantity-select";
import { cartTotal } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { setQuantity, useCart } from "@/lib/use-cart";

export function CartView() {
  const lines = useCart();
  if (!lines) return <p className="wrap py-16">Loading your cart…</p>;
  if (!lines.length) return <Message title="Your cart is empty">Put the kettle on and pick something out.</Message>;

  return (
    <div className="wrap py-12">
      <h1 className="text-5xl">Your cart</h1>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {lines.map(({ product, quantity }) => (
          <li key={product.slug} className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5">
            <ProductArt product={product} className="h-24" />
            <div className="min-w-40 flex-1">
              <Link href={`/products/${product.slug}`} className="font-display text-xl hover:underline">
                {product.name}
              </Link>
              <p className="text-muted">{formatPrice(product.price)} each</p>
            </div>
            <QuantitySelect label="Quantity" value={quantity} onChange={(q) => setQuantity(product.slug, q)} />
            <button
              type="button"
              className="link min-h-11"
              aria-label={`Remove ${product.name}`}
              onClick={() => setQuantity(product.slug, 0)}
            >
              Remove
            </button>
            <p className="ml-auto w-24 text-right font-bold">{formatPrice(product.price * quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col items-end gap-5">
        <p className="text-2xl font-bold">Total {formatPrice(cartTotal(lines))}</p>
        <Link href="/checkout" className="btn">
          Check out
        </Link>
      </div>
    </div>
  );
}
