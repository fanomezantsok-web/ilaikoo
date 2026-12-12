const sum = (list) => list.reduce((s, e) => s + e.price, 0);

export const totalTodo = (expenses) => sum(expenses.filter((e) => e.status === 'todo'));
export const totalDone = (expenses) => sum(expenses.filter((e) => e.status === 'done'));

// [{ id, name, items, total }] pour les catégories qui ont des produits
export function groupByCategory(expenses, categories) {
  return [...categories]
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'))
    .map((c) => {
      const items = expenses.filter((e) => e.categoryId === c.id);
      return { id: c.id, name: c.name, items, total: sum(items) };
    })
    .filter((g) => g.items.length > 0);
}