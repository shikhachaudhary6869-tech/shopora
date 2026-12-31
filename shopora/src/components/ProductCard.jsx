import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart, useToast } from '../hooks/useStore';
import { formatPrice } from '../utils/format';
import Rating from './Rating';
import WishlistButton from './WishlistButton';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const showToast = useToast();
  const { id, title, price, category, image, rating } = product;

  const handleAdd = () => {
    addToCart(product);
    showToast('Added to your cart');
  };

  return (
    <article className="product-card">
      <WishlistButton productId={id} title={title} />
      <Link to={`/product/${id}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" loading="lazy" />
      </Link>
      <div className="product-card__body">
        <p className="product-card__category">{category}</p>
        <h3 className="product-card__title" title={title}>{title}</h3>
        <Rating rating={rating} />
        <p className="product-card__price">{formatPrice(price)}</p>
        <div className="product-card__actions">
          <Link to={`/product/${id}`} className="button button--outline">View Details</Link>
          <button type="button" className="button button--primary" onClick={handleAdd}>
            <ShoppingCart size={16} aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
