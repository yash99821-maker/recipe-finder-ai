import { useState } from 'react'
import RecipeCard from './RecipeCard.jsx'
import { getIngredients } from './utils.js'

const API = 'https://www.themealdb.com/api/json/v1/1/search.php?s='

export default function App() {
  const [query, setQuery] = useState('')
  const [lastSearch, setLastSearch] = useState('')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)
  const [selected, setSelected] = useState(null)

  async function handleSearch(e) {
    e.preventDefault()
    const term = query.trim()
    if (!term) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(API + encodeURIComponent(term))
      if (!res.ok) throw new Error('Server error')
      const data = await res.json()
      setMeals(data.meals || [])
      setLastSearch(term)
      setSearched(true)
    } catch {
      setError('Could not load recipes. Check your internet and try again.')
      setMeals([])
    } finally {
      setLoading(false)
    }
  }

  function handleClear() {
    setQuery('')
    setLastSearch('')
    setMeals([])
    setError('')
    setSearched(false)
  }

  return (
    <main className="page">
      <header className="top">
        <h1>Recipe Finder</h1>
        <form onSubmit={handleSearch} className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a dish, e.g. biryani"
            aria-label="Search recipes"
          />
          <button type="submit" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
          {(query || searched) && (
            <button type="button" className="clear" onClick={handleClear}>Clear</button>
          )}
        </form>
      </header>

      {error && <p className="msg error">{error}</p>}
      {!error && !loading && searched && meals.length === 0 && (
        <p className="msg">No recipes found for "{lastSearch}". Try another dish name.</p>
      )}
      {!searched && !loading && !error && <p className="msg">Type a dish name and press Search.</p>}

      <section className="grid">
        {meals.map((m) => <RecipeCard key={m.idMeal} meal={m} onOpen={setSelected} />)}
      </section>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <article className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)} aria-label="Close">Close</button>
            <h2>{selected.strMeal}</h2>
            <img src={selected.strMealThumb} alt={selected.strMeal} />
            <h3>Ingredients</h3>
            <ul>{getIngredients(selected).map((i) => <li key={i}>{i}</li>)}</ul>
            <h3>Instructions</h3>
            <p className="steps">{selected.strInstructions}</p>
            {selected.strYoutube && (
              <a href={selected.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube</a>
            )}
          </article>
        </div>
      )}
    </main>
  )
}
