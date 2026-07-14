function SearchBar({ searchTerm, onSearchChange, onFilterClick }) {
  return (
    <div className="search-row">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <button className="filter-btn" onClick={onFilterClick}>
        ☰
      </button>
    </div>
  );
}

export default SearchBar;