# 🍳 Recipe Finder Application

A beautiful and responsive recipe discovery app built with React and Vite. Say goodbye to the eternal question of "what's for dinner?"—search by ingredients, browse curated categories, and save your favorite recipes straight to your device!

## ✨ Features

- **Discover New Meals**: Search for recipes using keywords or ingredients, powered by [TheMealDB API](https://www.themealdb.com/api.php).
- **Curated Categories**: One-click exploration of popular food categories like Pizza, Indian, Mexican, Seafood, and more.
- **Smart Filtering**: Built-in "Vegetarian Only" toggle to quickly narrow down recipe results.
- **Persistent Favorites**: Save the recipes you love! They are securely stored in your browser's `localStorage` so they're waiting for you the next time you open the app.
- **Interactive UI**: Elegant layout featuring expanding recipe cards that reveal complete cooking instructions.
- **Dedicated Saved View**: Easily access and manage all your favorited recipes in one centralized tab.
- **Responsive Design**: Looks and works flawlessly on desktop, tablet, and mobile devices.

## 🛠️ Technologies Used

- **Framework**: React 19 + Vite
- **Data Fetching**: Native Fetch API integration with TheMealDB
- **State Management**: React Hooks (`useState`, `useEffect`)
- **Persistence**: Front-end `localStorage` synchronization
- **Styling**: Vanilla CSS with modern flex and grid layouts

## 📂 Project Structure

```text
src/
├── components/     # UI Components (Header, RecipeGrid, CategoryRow, SearchControls, etc.)
├── App.jsx         # Main application container containing core logic & state
├── App.css         # Main application styles
├── index.css       # Global styles and CSS variables
└── main.jsx        # App entry point
```

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Navigate to the project directory**
   ```bash
   cd "6)React-Project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **View the Application**
   Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173`).

## 💡 Architecture & Best Practices

- **Separation of Concerns**: Breaking down complex layouts into encapsulated, highly-reusable functional components.
- **Robust Error Handling**: Gracefully handles network failures, empty search results, and malformed local storage data to prevent crashes.
- **Side Effect Management**: Strategic use of the `useEffect` hook to synchronize state with local storage and manage complex, asynchronous API calls.
- **Performance**: Prevents redundant renders and cleanly handles async operations with explicit loading and error states.

---
*Cooking up great code with modern React standards.*
