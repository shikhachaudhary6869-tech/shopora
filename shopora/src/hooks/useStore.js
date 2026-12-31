import { useContext } from 'react';
import { CartContext, ToastContext, WishlistContext } from '../context/contexts';

export const useCart = () => useContext(CartContext);
export const useWishlist = () => useContext(WishlistContext);
export const useToast = () => useContext(ToastContext);
