import React from 'react';
import RecipeCard from './RecipeCard';

export default function RecipeGrid({ recipes, favorites, expandedId, onToggleFavorite, onToggleDetails }) {
  return (
    <div className="recipe-grid">
      {recipes.map((meal) => (
        <RecipeCard
          key={meal.idMeal}
          meal={meal}
          isFavorite={favorites.includes(meal.idMeal)}
          isExpanded={expandedId === meal.idMeal}
          onToggleFavorite={onToggleFavorite}
          onToggleDetails={onToggleDetails}
        />
      ))}
    </div>
  );
}
