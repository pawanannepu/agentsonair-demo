import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTotal, formatPrice } from "../src/cart.js";

test("sums line items", () => {
  const items = [
    { price: 20, quantity: 2 },
    { price: 5.5, quantity: 1 },
  ];
  assert.equal(calculateTotal(items), 45.5);
});

test("returns 0 for an empty cart", () => {
  assert.equal(calculateTotal([]), 0);
});

test("formats prices as US dollars", () => {
  assert.equal(formatPrice(1234.5), "$1,234.50");
});
