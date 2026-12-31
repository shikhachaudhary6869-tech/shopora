export const MAX_QUANTITY = 99;

// Money is added in whole cents to avoid floating point errors (0.1 + 0.2 !== 0.3).
const toCents = (price) => Math.round(price * 100);

export const getSubtotal = ({ price, quantity }) => (toCents(price) * quantity) / 100;

export const getTotalItems = (items) => items.reduce((sum, item) => sum + item.quantity, 0);

export const getTotalPrice = (items) =>
  items.reduce((sum, item) => sum + toCents(item.price) * item.quantity, 0) / 100;
