import { useLocalStorage } from '../hooks/useLocalStorage';
import { getTotalItems, getTotalPrice, MAX_QUANTITY } from '../utils/cartMath';
import { CartContext } from './contexts';

const STORAGE_KEY = 'shopora-cart';

const isCartItem = (item) =>
  Number.isFinite(item?.id) &&
  Number.isFinite(item.price) &&
  Number.isInteger(item.quantity) &&
  item.quantity >= 1;

const clamp = (quantity) => Math.min(Math.max(quantity, 1), MAX_QUANTITY);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEY, isCartItem);

  const addToCart = (product, quantity = 1) => {
    setItems((current) => {
      const exists = current.some((item) => item.id === product.id);
      if (exists) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: clamp(item.quantity + quantity) } : item,
        );
      }
      const { id, title, price, image, category } = product;
      return [...current, { id, title, price, image, category, quantity: clamp(quantity) }];
    });
  };

  const changeQuantity = (id, step) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: clamp(item.quantity + step) } : item,
      ),
    );
  };

  const removeFromCart = (id) => setItems((current) => current.filter((item) => item.id !== id));
  const clearCart = () => setItems([]);

  const value = {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    increaseQuantity: (id) => changeQuantity(id, 1),
    decreaseQuantity: (id) => changeQuantity(id, -1),
    totalItems: getTotalItems(items),
    totalPrice: getTotalPrice(items),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
