import { Star } from 'lucide-react';

function Rating({ rating }) {
  if (!rating) return null;

  return (
    <p className="rating">
      <Star size={16} fill="currentColor" aria-hidden="true" />
      <strong>{rating.rate}</strong>
      <span>({rating.count} reviews)</span>
    </p>
  );
}

export default Rating;
