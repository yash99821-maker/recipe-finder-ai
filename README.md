# Recipe Finder

Live demo: https://recipe-finder-ai-sage.vercel.app

A frontend-only React (Vite) app that searches recipes using the free [TheMealDB API](https://www.themealdb.com/api.php). Search a dish, browse result cards, open one to see ingredients and instructions.

## Run locally
```bash
npm install
npm run dev
```

## Features
- Search recipes by name
- Loading, empty-result and error states
- Recipe detail modal (ingredients + instructions)
- Responsive layout
- Clear button to reset the search
- YouTube link for each recipe (when available)
  
## Prompts used during development
1. "Build a Recipe Finder React app with Vite. Frontend only, using TheMealDB search API. Search box, grid of recipe cards, and a detail view."
2. "Add loading, error and empty-result states to the search."
3. "Write a helper that collects strIngredient1-20 and strMeasure1-20 into one clean list."
4. "Style it to be responsive and keyboard-accessible."

## How AI assisted
AI (Claude) generated the first version of the project structure, the fetch logic, the ingredient-parsing helper and the base CSS. I reviewed the code, ran it, and refined it (see below).

## Improvements and refactoring after reviewing the AI-generated code
1. **Bug fix (stale text):** In the first version the "No recipes found for ..." message used the live input value, so it changed while I typed a new query. Fix: store the searched term in a separate `lastSearch` state and show that.
2. **Refactor:** `getIngredients` was inside `App.jsx`. Moved it to `src/utils.js` so it can be reused and tested on its own.
3. **Refactor:** The card markup inside `App.jsx` was repeated JSX. Extracted it into a `RecipeCard` component (`src/RecipeCard.jsx`) with an `onOpen` prop.
4. **UX improvement:** Added a Clear button that resets the query, results, error and searched state.
5. **Feature:** Added a "Watch on YouTube" link in the detail modal using the API's `strYoutube` field. 
6. **Error state:** Hid the "Type a dish name" hint when an error is showing, so two messages never appear together.
7. Changed the search placeholder text and the brand color to match my preference.
