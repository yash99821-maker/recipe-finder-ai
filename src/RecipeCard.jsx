export default function RecipeCard({ meal, onOpen }) {
  return (
    <button className="card" onClick={() => onOpen(meal)}>
      <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
      <h2>{meal.strMeal}</h2>
      <span>{meal.strCategory} · {meal.strArea}</span>
    </button>
  )
}
