import React from 'react';

export default function Header({ favoritesCount, showFavorites, onToggleFavorites }) {
  return (
    <header className="header">
      <h1>Recipe Finder</h1>
      <button
        className={`favorites-badge ${showFavorites ? 'favorites-badge-active' : ''}`}
        onClick={onToggleFavorites}
        aria-label="View saved recipes"
      >
        {showFavorites ? 'Back to Recipes' : `Saved: ${favoritesCount}`}
      </button>
    </header>
  );
}
