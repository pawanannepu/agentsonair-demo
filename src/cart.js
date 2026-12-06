/**
 * Checkout pricing helpers.
 */

/**
 * Sum line items (price x quantity) and apply a percentage discount.
 * @param {{ price: number, quantity: number }[]} items
 * @param {number} discountPercent Whole-number percentage, e.g. 10 for 10%.
 * @returns {number} Total in dollars, rounded to cents.
 */
export function calculateTotal(items, discountPercent = 0) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  // BUG: subtracts the percentage as a flat dollar amount.
  const total = subtotal - discountPercent;
  return Math.round(total * 100) / 100;
}

/**
 * Format a dollar amount for display, e.g. 1234.5 -> "$1,234.50".
 * @param {number} amount
 */
export function formatPrice(amount) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
