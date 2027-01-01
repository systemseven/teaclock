"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/use-cart";
import { QuantitySelect } from "./quantity-select";

export function AddToCart({ slug }: { slug: string }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <QuantitySelect label="Quantity" value={quantity} onChange={setQuantity} />
        <button
          type="button"
          className="btn"
          onClick={() => {
            addToCart(slug, quantity);
            setAdded(true);
          }}
        >
          Add to cart
        </button>
      </div>
      <p role="status" className="mt-4 min-h-7">
        {added && (
          <>
            Added to cart.{" "}
            <Link href="/cart" className="link font-bold">
              View cart
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
