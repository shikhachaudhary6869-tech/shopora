function SortDropdown({ value, onChange }) {
  return (
    <label className="field">
      <select
        aria-label="Sort products"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="default">Default sorting</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </label>
  );
}

export default SortDropdown;
