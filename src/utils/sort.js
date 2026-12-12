// mode : 'desc' (prix décroissant), 'asc' (prix croissant), 'category'
export function sortExpenses(expenses, mode, categories) {
  const nameOf = (e) => categories.find((c) => c.id === e.categoryId)?.name ?? '';
  const compare = {
    desc: (a, b) => b.price - a.price,
    asc: (a, b) => a.price - b.price,
    category: (a, b) => nameOf(a).localeCompare(nameOf(b), 'fr') || b.price - a.price,
  }[mode];
  return [...expenses].sort(compare);
}