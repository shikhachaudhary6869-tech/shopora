import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import CartItem from '../components/CartItem';
import { useCart } from '../hooks/useStore';
import { formatPrice } from '../utils/format';
import '../styles/Cart.css';

function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container page">
        <div className="state-box">
          <div className="empty-illustration" aria-hidden="true">
            <ShoppingBag size={64} strokeWidth={1.4} />
          </div>
          <h1>Your cart is empty</h1>
          <p>Looks like you have not added anything yet.</p>
          <Link to="/#products" className="button button--primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <h1>Shopping Cart</h1>
      <div className="cart">
        <ul className="cart__list">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <aside className="summary">
          <h2>Order Summary</h2>
          <dl>
            <div>
              <dt>Total items</dt>
              <dd data-testid="total-items">{totalItems}</dd>
            </div>
            <div className="summary__total">
              <dt>Grand total</dt>
              <dd data-testid="grand-total">{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <p className="summary__note">This is a demo store, so no payment is taken.</p>
          <Link to="/#products" className="button button--primary">Continue Shopping</Link>
          <button type="button" className="button button--outline" onClick={clearCart}>Clear Cart</button>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
