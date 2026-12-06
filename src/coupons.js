/**
 * Coupon codes for checkout.
 */

const COUPONS = {
  SAVE10: 10,
  SAVE20: 20,
  STAFF100: 100,
};

/**
 * Apply a coupon code to an order total.
 * @param {number} total Order total in dollars.
 * @param {string} code Coupon code entered by the shopper.
 * @returns {number} The discounted total.
 */
export function applyCoupon(total, code) {
  const percent = COUPONS[code];
  return total - (total * percent) / 100;
}
