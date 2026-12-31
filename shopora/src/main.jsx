import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Transitions are off so the URL-backed search box keeps the cursor in place. */}
    <BrowserRouter basename={import.meta.env.BASE_URL} useTransitions={false}>
      <CartProvider>
        <WishlistProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
