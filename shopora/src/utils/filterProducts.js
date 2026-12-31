const comparators = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
};

// Search and wishlist narrow the list first, then sorting orders a copy of it.
export function filterAndSort(products, { query, sort, onlyIds }) {
  const term = query.trim().toLowerCase();
  const matches = products.filter(
    (product) =>
      product.title.toLowerCase().includes(term) && (!onlyIds || onlyIds.includes(product.id)),
  );

  return comparators[sort] ? [...matches].sort(comparators[sort]) : matches;
}
