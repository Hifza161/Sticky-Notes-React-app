import { Search, Star } from "lucide-react";

function SearchBar({ searchTerm, onSearchChange, onFilterClick, isPinnedFilter }) {
  return (
    <div className="search-row">
      <div className="search-input-wrap">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <button
        className={`filter-btn ${isPinnedFilter ? "active" : ""}`}
        onClick={onFilterClick}
        title={isPinnedFilter ? "Showing pinned only" : "Show pinned only"}
      >
        <Star size={16} fill={isPinnedFilter ? "currentColor" : "none"} />
      </button>
    </div>
  );
}

export default SearchBar;