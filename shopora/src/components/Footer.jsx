import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">SHOPORA</p>
          <p>Everyday favorites, picked for you.</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/#products">Products</Link>
          <Link to="/cart">Cart</Link>
        </nav>
        <p className="footer__note">
          Demo store. Product data from{' '}
          <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">Fake Store API</a>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
