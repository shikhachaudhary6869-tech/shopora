import { Heart } from 'lucide-react';
import { useWishlist } from '../hooks/useStore';

function WishlistButton({ productId, title }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(productId);

  return (
    <button
      type="button"
      className={`wishlist-button ${saved ? 'is-saved' : ''}`}
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove from' : 'Add to'} wishlist: ${title}`}
      onClick={() => toggleWishlist(productId)}
    >
      <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}

export default WishlistButton;
