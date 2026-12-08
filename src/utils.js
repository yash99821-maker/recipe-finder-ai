export function getIngredients(meal) {
  const list = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]
    const qty = meal[`strMeasure${i}`]
    if (name && name.trim()) list.push(`${qty ? qty.trim() + ' ' : ''}${name.trim()}`)
  }
  return list
}
