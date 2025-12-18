export default function GlobalSearchBar({ value, onChange }) {
  return (
    <div className="global-search">
      <input
        type="search"
        className="input input-lg"
        placeholder="Search for products, categories, orders..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}



