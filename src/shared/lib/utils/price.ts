/**
 * Product pricing helpers.
 *
 * The API returns `price` and `discountValue` as strings, and `discountValue`
 * is always a percentage regardless of the `discountType` label the backend
 * sends. Every surface (product card, product page, cart line, order summary)
 * must use this one calculation so the customer sees the same number
 * everywhere, rounded to two decimals.
 */
export const getEffectivePrice = (product?: {
  price?: string | number | null;
  discountValue?: string | number | null;
} | null): number => {
  const price = Number(product?.price ?? 0) || 0;
  const discount = Number(product?.discountValue ?? 0) || 0;
  const value = discount > 0 ? price - (price * discount) / 100 : price;
  return roundPrice(value);
};

export const roundPrice = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * 100) / 100;
};

export const cartSubtotal = (
  items?: { product?: { price?: string | number | null; discountValue?: string | number | null } | null; quantity?: number | null }[] | null
): number => {
  const total = (items ?? []).reduce(
    (sum, item) =>
      sum + getEffectivePrice(item.product) * (item.quantity ?? 1),
    0
  );
  return roundPrice(total);
};
