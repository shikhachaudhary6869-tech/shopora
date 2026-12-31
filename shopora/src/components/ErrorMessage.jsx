import { RefreshCw, WifiOff } from 'lucide-react';

function ErrorMessage({ message = 'We could not load the products. Please check your connection.', onRetry }) {
  return (
    <div className="state-box" role="alert">
      <WifiOff size={44} aria-hidden="true" />
      <h2>Something went wrong</h2>
      <p>{message}</p>
      <button type="button" className="button button--primary" onClick={onRetry}>
        <RefreshCw size={16} aria-hidden="true" />
        Try Again
      </button>
    </div>
  );
}

export default ErrorMessage;
