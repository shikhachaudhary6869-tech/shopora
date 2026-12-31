const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatPrice = (amount) => currency.format(amount);

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
