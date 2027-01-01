import { getProduct, type Product } from "./products.ts";

export const MAX_QUANTITY = 10;

/** Product slug to quantity. */
export type Cart = Record<string, number>;
export type CartLine = { product: Product; quantity: number };

/** Turns untrusted cart data into lines, dropping unknown products and bad quantities. */
export function toLines(cart: unknown): CartLine[] {
  if (typeof cart !== "object" || cart === null) return [];
  return Object.entries(cart).flatMap(([slug, quantity]) => {
    const product = getProduct(slug);
    return product && Number.isInteger(quantity) && quantity > 0
      ? [{ product, quantity: Math.min(quantity, MAX_QUANTITY) }]
      : [];
  });
}

export const cartTotal = (lines: CartLine[]) =>
  lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
