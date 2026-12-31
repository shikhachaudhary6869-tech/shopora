import { Minus, Plus } from 'lucide-react';
import { MAX_QUANTITY } from '../utils/cartMath';

function QuantitySelector({ quantity, label, onIncrease, onDecrease }) {
  return (
    <div className="quantity" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" aria-label="Decrease quantity" onClick={onDecrease} disabled={quantity <= 1}>
        <Minus size={16} />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={onIncrease}
        disabled={quantity >= MAX_QUANTITY}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

export default QuantitySelector;
