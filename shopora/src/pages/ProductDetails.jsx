import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import ErrorMessage from '../components/ErrorMessage';
import ProductGrid from '../components/ProductGrid';
import QuantitySelector from '../components/QuantitySelector';
import Rating from '../components/Rating';
import WishlistButton from '../components/WishlistButton';
import { useFetch } from '../hooks/useFetch';
import { useCart, useToast } from '../hooks/useStore';
import { paths } from '../services/api';
import { MAX_QUANTITY } from '../utils/cartMath';
import { formatPrice } from '../utils/format';
import '../styles/ProductDetails.css';

function RelatedProducts({ category, currentId }) {
  const { data } = useFetch(paths.category(category));
  const related = (data ?? []).filter((item) => item.id !== currentId).slice(0, 4);

  // Related items are optional, so nothing is shown if they cannot be loaded.
  if (related.length === 0) return null;

  return (
    <section className="section">
      <div className="section__heading">
        <h2>Related Products</h2>
      </div>
      <ProductGrid products={related} />
    </section>
  );
}

function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const showToast = useToast();

  const handleAdd = () => {
    addToCart(product, quantity);
    showToast(`Added ${quantity} to your cart`);
  };

  return (
    <article className="details">
      <div className="details__media">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="details__info">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.title}</h1>
        <Rating rating={product.rating} />
        <p className="details__price">{formatPrice(product.price)}</p>
        <p className="details__description">{product.description}</p>
        <div className="details__actions">
          <QuantitySelector
            quantity={quantity}
            label={product.title}
            onIncrease={() => setQuantity((value) => Math.min(value + 1, MAX_QUANTITY))}
            onDecrease={() => setQuantity((value) => Math.max(value - 1, 1))}
          />
          <button type="button" className="button button--primary button--large" onClick={handleAdd}>
            <ShoppingCart size={18} aria-hidden="true" /> Add to Cart
          </button>
          <WishlistButton productId={product.id} title={product.title} />
        </div>
      </div>
    </article>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error, retry } = useFetch(paths.product(id));

  return (
    <div className="container page">
      <Link to="/#products" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" /> Back to Shopping
      </Link>

      {loading && (
        <div className="details" role="status" aria-label="Loading product">
          <div className="skeleton details__skeleton" />
          <div className="skeleton details__skeleton" />
        </div>
      )}
      {error && <ErrorMessage message="We could not load this product." onRetry={retry} />}
      {!loading && !error && !product && (
        <div className="state-box">
          <h1>Product not found</h1>
          <p>This product does not exist or has been removed.</p>
        </div>
      )}
      {product && (
        // The key resets the quantity selector when the user opens another product.
        <div key={product.id}>
          <ProductInfo product={product} />
          <RelatedProducts category={product.category} currentId={product.id} />
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
