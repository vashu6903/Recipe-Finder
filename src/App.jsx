import React, { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoryRow from './components/CategoryRow';
import SearchControls from './components/SearchControls';
import StatsBar from './components/StatsBar';
import RecipeGrid from './components/RecipeGrid';
import SavedView from './components/SavedView';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Curated food categories
const curatedCategories = [
  { name: "Pizza", query: "pizza" },
  { name: "Indian", query: "curry" },
  { name: "Chicken", query: "chicken" },
  { name: "Salad", query: "salad" },
  { name: "Pasta", query: "pasta" },
  { name: "Seafood", query: "fish" },
  { name: "Dessert", query: "cake" },
  { name: "Mexican", query: "taco" },
  { name: "Soup", query: "soup" },
];

export default function RecipeFinder() {
  // --- 1. STATE VARIABLES ---
  // useState is a ReactHook that lets you add state variables.
  // When these values change, React automatically redelivers the UI on the screen.
  
  // What the user is currently typing in the search box
  const [searchInput, setSearchInput] = useState(''); 
  // Evaluated search query after clicking "Search" (defaults to "pizza")
  const [searchTerm, setSearchTerm] = useState('pizza'); 
  // The raw data from the API (a list of meals)
  const [recipes, setRecipes] = useState([]); 

  // --- 2. LOCAL STORAGE (PERSISTENCE) ---
  // To stop our favorited recipes from disappearing on refresh, we load them from the browser's hard drive
  const [savedRecipes, setSavedRecipes] = useState(() => {
    try {
      const item = localStorage.getItem('recipe_finder_saved_recipes');
      if (!item) return [];
      const parsed = JSON.parse(item);
      if (Array.isArray(parsed)) {
        return parsed.filter(m => m && typeof m === 'object' && m.idMeal);
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  // We use this array (e.g., [1342, 6344]) to quickly check if a meal is favorited or not
  const favorites = savedRecipes.map(r => r.idMeal);
  
  // Keep track of which recipe card is 'expanded' to show instructions. 'null' means no card is expanded.
  const [expandedId, setExpandedId] = useState(null);
  
  // Loading and Error management
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false); // Controls if we are viewing saved recipes or the main search page

  // --- 3. SIDE EFFECTS (useEffect) ---
  // useEffect tells React to do something automatically AFTER the screen has rendered.

  // 1. Sync saved recipes back to the browser's hard drive whenever they change.
  useEffect(() => {
    localStorage.setItem('recipe_finder_saved_recipes', JSON.stringify(savedRecipes));
  }, [savedRecipes]);

  // 2. Automatically grab recipes from the internet whenever 'searchTerm' changes.
  useEffect(() => {
    // We use an 'async' function because HTTP requests take time over the internet
    const fetchRecipes = async () => {
      setLoading(true);  // Turn on the loading spinner
      setError(null);    // Reset any previous errors

      try {
        // Find recipes mentioning our search term via TheMealDB's public API
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`);
        const data = await response.json(); // Convert internet response into a JSON object

        if (data.meals) {
          setRecipes(data.meals); // Found recipes! Save them into state.
        } else {
          setRecipes([]); // Nothing found, reset state
          setError(`No recipes found for "${searchTerm}". Try another ingredient!`);
        }
      } catch {
        // Happens if the internet connects breaks (like Wi-Fi goes down)
        setError("Failed to fetch data. Please check your connection.");
      } finally {
        setLoading(false); // Turn off the loading spinner no matter what happens
      }
    };
    
    fetchRecipes(); // Actually execute the block we just defined
  }, [searchTerm]); // This tells React WHEN to re-run this effect: every time "searchTerm" changes!

  // --- 4. EVENT HANDLERS ---
  // These are functions attached to button clicks and form submissions

  // Happens when the user clicks 'Search' or hits enter
  const handleSearch = (e) => {
    e.preventDefault(); // Stop the webpage from reloading (which is the default HTML form behavior)
    if (searchInput.trim()) {
      setSearchTerm(searchInput); // Tell the API effect to trigger with the new word
      setSearchInput('');         // Clear the input box text
      setShowFavorites(false);    // Navigate back to the main browse view
    }
  };

  // Toggles the "Save/Saved" status for a specific recipe (called from down inside the RecipeCard component)
  const toggleFavorite = (meal) => {
    setSavedRecipes(prev => {
      const isSaved = prev.some(r => r.idMeal === meal.idMeal);
      if (isSaved) {
        return prev.filter(r => r.idMeal !== meal.idMeal);
      } else {
        return [...prev, meal];
      }
    });
  };

  // Opens or closes the 'Details' box featuring instructions
  const toggleDetails = (id) => {
    setExpandedId(prev => prev === id ? null : id); // If clicking the same open box, close it (null). Else, open it.
  };

  // Triggered when a user clicks a popular category pill at the top of the page
  const handleSelectCategory = (query) => {
    setSearchTerm(query);
    setShowFavorites(false); // switch back to main view
  };

  // Filter our recipe list before feeding it to the UI if the vegToggle is on
  const displayedRecipes = vegOnly
    ? recipes.filter(r => r.strCategory === 'Vegetarian' || r.strCategory === 'Vegan')
    : recipes;

  // Decide the big title for the UI by checking if we searched for a curated category
  const sectionTitle = curatedCategories.find(c => c.query === searchTerm)
    ? curatedCategories.find(c => c.query === searchTerm).name
    : `Results for "${searchTerm}"`;

  // --- 5. RENDER PHASE ---
  // This return statement is JSX: HTML tags mixed directly with JavaScript variables (inside curly braces).
  // Custom tags (like <Header />) represent child components imported from the 'components' folder,
  // making this file shorter and easier to read!
  return (
    <div className="app-container">
      <Header
        favoritesCount={favorites.length}
        showFavorites={showFavorites}
        onToggleFavorites={() => setShowFavorites(prev => !prev)}
      />

      {/* === SAVED VIEW === */}
      {showFavorites ? (
        <SavedView
          savedRecipes={savedRecipes}
          favorites={favorites}
          expandedId={expandedId}
          onToggleFavorite={toggleFavorite}
          onToggleDetails={toggleDetails}
        />
      ) : (
        <>
          <HeroSection />

          <CategoryRow
            categories={curatedCategories}
            searchTerm={searchTerm}
            onSelectCategory={handleSelectCategory}
          />

          <SearchControls
            searchInput={searchInput}
            onSearchInputChange={setSearchInput}
            onSearch={handleSearch}
            vegOnly={vegOnly}
            onVegToggle={setVegOnly}
          />

          {/* Stats Bar */}
          {!loading && !error && displayedRecipes.length > 0 && (
            <StatsBar recipes={displayedRecipes} favoritesCount={favorites.length} />
          )}

          {/* Loading / Error States */}
          {loading && <div className="status-message loading">Whipping up something delicious... ⏳</div>}
          {!loading && error && <div className="status-message error">{error}</div>}

          {/* Main Content */}
          {!loading && !error && (
            <>
              <h2 className="section-title">{sectionTitle}</h2>

              <RecipeGrid
                recipes={displayedRecipes}
                favorites={favorites}
                expandedId={expandedId}
                onToggleFavorite={toggleFavorite}
                onToggleDetails={toggleDetails}
              />
            </>
          )}

          {!loading && !error && displayedRecipes.length === 0 && recipes.length > 0 && (
            <div className="status-message">No vegetarian options found for this search. Try another category!</div>
          )}
        </>
      )}

      <Footer />
      <ScrollToTop />
    </div>
  );
}