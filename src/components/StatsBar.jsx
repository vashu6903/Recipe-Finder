import React from 'react';

export default function StatsBar({ recipes, favoritesCount }) {
  const cuisineCount = [...new Set(recipes.map(r => r.strArea).filter(Boolean))].length;

  return (
    <div className="stats-bar">
      <div className="stat-chip">
        Results: <span className="stat-number">{recipes.length}</span>
      </div>
      <div className="stat-chip">
        Saved: <span className="stat-number">{favoritesCount}</span>
      </div>
      <div className="stat-chip">
        Cuisines: <span className="stat-number">{cuisineCount}</span>
      </div>
    </div>
  );
}
