import React from 'react';
import RecipeCard from './RecipeCard';

export default function SavedView({ savedRecipes, favorites, expandedId, onToggleFavorite, onToggleDetails }) {
  if (savedRecipes.length === 0) {
    return (
      <div className="saved-empty">
        <div className="saved-empty-icon"></div>
        <h2>No Saved Recipes Yet</h2>
        <p>Start exploring and save the recipes you love! They'll appear here.</p>
      </div>
    );
  }

  return (
    <div className="saved-view">
      <div className="saved-header">
        <h2 className="section-title">Your Saved Recipes</h2>
        <span className="saved-count">{savedRecipes.length} {savedRecipes.length === 1 ? 'recipe' : 'recipes'} saved</span>
      </div>

      <div className="recipe-grid">
        {savedRecipes.map((meal) => (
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
    </div>
  );
}
