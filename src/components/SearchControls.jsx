import React from 'react';

export default function SearchControls({ searchInput, onSearchInputChange, onSearch, vegOnly, onVegToggle }) {
  return (
    <div className="controls">
      <form onSubmit={onSearch} className="search-form">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => onSearchInputChange(e.target.value)}
          placeholder="Search any ingredient or dish..."
        />
        <button type="submit">Search</button>
      </form>

      <label className="veg-toggle">
        <input
          type="checkbox"
          checked={vegOnly}
          onChange={(e) => onVegToggle(e.target.checked)}
        />
        Vegetarian / Vegan Only
      </label>
    </div>
  );
}
