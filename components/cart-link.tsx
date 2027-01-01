"use client";

import Link from "next/link";
import { useCart } from "@/lib/use-cart";

export function CartLink() {
  const count = useCart()?.reduce((sum, line) => sum + line.quantity, 0) ?? 0;
  return (
    <Link href="/cart" className="link font-bold">
      Cart ({count})
    </Link>
  );
}
