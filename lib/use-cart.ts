"use client";

import { useMemo, useSyncExternalStore } from "react";
import { MAX_QUANTITY, toLines, type Cart, type CartLine } from "./cart";

const KEY = "teaclock-cart";
const CHANGED = "teaclock-cart-changed";

function parse(raw: string | null): Cart {
  try {
    return Object.fromEntries(
      toLines(JSON.parse(raw ?? "{}")).map((l) => [l.product.slug, l.quantity]),
    );
  } catch {
    return {};
  }
}

function save(cart: Cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event(CHANGED));
}

export function setQuantity(slug: string, quantity: number) {
  save({ ...parse(localStorage.getItem(KEY)), [slug]: quantity });
}

export function addToCart(slug: string, quantity: number) {
  const current = parse(localStorage.getItem(KEY))[slug] ?? 0;
  setQuantity(slug, Math.min(current + quantity, MAX_QUANTITY));
}

export const clearCart = () => save({});

function subscribe(onChange: () => void) {
  // "storage" covers other tabs, CHANGED covers this one.
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

/** Cart lines, or null until the browser's saved cart has loaded. */
export function useCart(): CartLine[] | null {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY) ?? "{}",
    () => null,
  );
  return useMemo(() => (raw === null ? null : toLines(parse(raw))), [raw]);
}
