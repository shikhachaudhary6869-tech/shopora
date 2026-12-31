import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useStore';
import { getSubtotal } from '../utils/cartMath';
import { formatPrice } from '../utils/format';
import QuantitySelector from './QuantitySelector';

function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <li className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item__media">
        <img src={item.image} alt={item.title} />
      </Link>
      <div className="cart-item__info">
        <Link to={`/product/${item.id}`} className="cart-item__title">{item.title}</Link>
        <p>Unit price: {formatPrice(item.price)}</p>
      </div>
      <QuantitySelector
        quantity={item.quantity}
        label={item.title}
        onIncrease={() => increaseQuantity(item.id)}
        onDecrease={() => decreaseQuantity(item.id)}
      />
      <p className="cart-item__subtotal">
        <span>Subtotal</span>
        <strong>{formatPrice(getSubtotal(item))}</strong>
      </p>
      <button
        type="button"
        className="cart-item__remove"
        aria-label={`Remove ${item.title}`}
        onClick={() => removeFromCart(item.id)}
      >
        <Trash2 size={18} aria-hidden="true" /> Remove
      </button>
    </li>
  );
}

export default CartItem;
