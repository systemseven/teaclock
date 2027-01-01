import assert from "node:assert/strict";
import { test } from "node:test";
import { cartTotal, toLines } from "./cart.ts";
import { products } from "./products.ts";

const [a, b] = products;

test("totals use catalog prices", () => {
  const lines = toLines({ [a.slug]: 2, [b.slug]: 1 });
  assert.equal(cartTotal(lines), a.price * 2 + b.price);
});

test("bad cart data is dropped and quantities are capped", () => {
  for (const bad of [null, "x", [], { nope: 1 }, { [a.slug]: -1 }, { [a.slug]: 1.5 }, { [a.slug]: "2" }])
    assert.deepEqual(toLines(bad), []);
  assert.equal(toLines({ [a.slug]: 999 })[0].quantity, 10);
});

test("product slugs are unique and prices are whole cents", () => {
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const p of products) assert.ok(Number.isInteger(p.price) && p.price > 0, p.slug);
});
