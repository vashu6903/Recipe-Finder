import React from 'react';

export default function CategoryRow({ categories, searchTerm, onSelectCategory }) {
  return (
    <div className="category-row">
      {categories.map(cat => (
        <button
          key={cat.name}
          className={`category-pill ${searchTerm === cat.query ? 'active-pill' : ''}`}
          onClick={() => onSelectCategory(cat.query)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
