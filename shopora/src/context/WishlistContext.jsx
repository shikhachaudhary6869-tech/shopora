import { useLocalStorage } from '../hooks/useLocalStorage';
import { WishlistContext } from './contexts';

const STORAGE_KEY = 'shopora-wishlist';
const isProductId = (id) => Number.isFinite(id);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage(STORAGE_KEY, isProductId);

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id],
    );
  };

  const isWishlisted = (id) => wishlist.includes(id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}
