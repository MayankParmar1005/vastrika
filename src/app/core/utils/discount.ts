/** Returns a rounded discount, or null when prices do not describe a valid discount. */
export function calculateDiscount(originalPrice: number | null | undefined, sellingPrice: number): number | null {
  if (originalPrice == null || !Number.isFinite(originalPrice) || !Number.isFinite(sellingPrice) || originalPrice <= 0 || sellingPrice < 0 || sellingPrice >= originalPrice) return null;
  const discount = Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
  return discount > 0 ? discount : null;
}
