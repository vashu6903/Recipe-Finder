import React from 'react';

// Extract up to 6 ingredients from a meal object
function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(ingredient);
    }
  }
  return ingredients.slice(0, 6);
}

export default function RecipeCard({ meal, isFavorite, isExpanded, onToggleFavorite, onToggleDetails }) {
  return (
    <div className="recipe-card">
      <div className="image-container">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="recipe-image" />
        <div className="image-overlay"></div>
        {meal.strArea && (
          <span className="card-badge">{meal.strArea}</span>
        )}
      </div>

      <div className="recipe-content">
        <h3>{meal.strMeal}</h3>

        <div className="card-meta">
          <span className="category-tag">{meal.strCategory}</span>
          {meal.strArea && <span className="area-tag">{meal.strArea}</span>}
        </div>

        {/* Ingredient Preview */}
        <div className="ingredient-list">
          {getIngredients(meal).map((ing, idx) => (
            <span key={idx} className="ingredient-chip">{ing}</span>
          ))}
        </div>

        <div className="button-group">
          <button
            className={`btn-fav ${isFavorite ? 'active' : ''}`}
            onClick={() => onToggleFavorite(meal)}
          >
            {isFavorite ? 'Saved' : 'Save'}
          </button>
          <button
            className="btn-details"
            onClick={() => onToggleDetails(meal.idMeal)}
          >
            {isExpanded ? 'Less' : 'Details'}
          </button>
        </div>

        {isExpanded && (
          <div className="recipe-details">
            <p><strong>Instructions:</strong></p>
            <p>{meal.strInstructions.substring(0, 250)}...</p>
            {meal.strYoutube && (
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                Watch Tutorial
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
