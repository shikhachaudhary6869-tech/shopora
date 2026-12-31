import { ALL_CATEGORIES } from '../hooks/useProducts';
import { capitalize } from '../utils/format';

function CategoryFilter({ categories, value, onChange }) {
  return (
    <label className="field">
      <select
        aria-label="Filter by category"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value={ALL_CATEGORIES}>All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>{capitalize(category)}</option>
        ))}
      </select>
    </label>
  );
}

export default CategoryFilter;
