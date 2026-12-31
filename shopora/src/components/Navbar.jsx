import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../hooks/useStore';
import '../styles/Navbar.css';

const links = [
  { to: '/', label: 'Home', isActive: ({ pathname, hash }) => pathname === '/' && !hash },
  { to: '/#products', label: 'Products', isActive: ({ hash }) => hash === '#products' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <nav className="container navbar__inner" aria-label="Main">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">S</span>
          SHOPORA
        </Link>

        <ul id="nav-links" className={`navbar__links ${menuOpen ? 'is-open' : ''}`}>
          {links.map(({ to, label, isActive }) => (
            <li key={to}>
              <Link to={to} className={isActive(location) ? 'active' : ''} onClick={closeMenu}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <Link
            to="/cart"
            className="navbar__cart"
            aria-label={`Cart, ${totalItems} items`}
            onClick={closeMenu}
          >
            <ShoppingBag size={22} aria-hidden="true" />
            {totalItems > 0 && (
              <span className="navbar__badge">{totalItems > 99 ? '99+' : totalItems}</span>
            )}
          </Link>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
