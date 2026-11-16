/**
 * Formats a number as Indian Rupee (INR) currency.
 * e.g., 1499 -> "₹1,499"
 */
export const formatPrice = (price) => {
  if (price === undefined || price === null || isNaN(price)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
};

export default formatPrice;
