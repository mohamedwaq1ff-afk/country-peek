function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <input
        className="search-bar__input"
        type="text"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        aria-label="Search for a country"
      />
    </div>
  );
}

export default SearchBar;