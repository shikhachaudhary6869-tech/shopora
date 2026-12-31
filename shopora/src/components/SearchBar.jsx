import { Search } from 'lucide-react';

function SearchBar({ value, onChange }) {
  return (
    <label className="field field--search">
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        placeholder="Search products..."
        aria-label="Search products by title"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchBar;
