import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

function NotFound() {
  return (
    <div className="container page not-found">
      <p className="not-found__code" aria-hidden="true">404</p>
      <h1>Oops! Page Not Found</h1>
      <p>The page you are looking for has moved or never existed.</p>
      <Link to="/" className="button button--primary button--large">
        <Home size={18} aria-hidden="true" /> Return Home
      </Link>
    </div>
  );
}

export default NotFound;
