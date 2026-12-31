import { paths } from '../services/api';
import { useFetch } from './useFetch';

export const ALL_CATEGORIES = 'all';

// All products, or only one category using the category endpoint.
export function useProducts(category = ALL_CATEGORIES) {
  const path = category === ALL_CATEGORIES ? paths.products : paths.category(category);
  const { data, ...state } = useFetch(path);
  return { products: data ?? [], ...state };
}
