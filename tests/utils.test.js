import { describe, expect, it } from 'vitest';
import { formatAr, parsePrice } from '../src/utils/money.js';
import { sortExpenses } from '../src/utils/sort.js';
import { groupByCategory, totalDone, totalTodo } from '../src/utils/totals.js';

const categories = [{ id: 1, name: 'Fournitures' }, { id: 2, name: 'Accessoires' }];
const expenses = [
  { id: 1, categoryId: 1, price: 6000, status: 'todo' },
  { id: 2, categoryId: 2, price: 80000, status: 'todo' },
  { id: 3, categoryId: 1, price: 4000, status: 'done' },
];

describe('montants', () => {
  it('formate en Ariary', () => expect(formatAr(1500000)).toBe('1 500 000 Ar'));
  it('lit un prix', () => expect(parsePrice('1 500 000')).toBe(1500000));
  it('refuse un prix invalide', () => {
    for (const bad of ['', '0', '-5', '12,5', 'abc']) expect(parsePrice(bad)).toBeNull();
  });
});

describe('totaux et tris', () => {
  it('sépare à faire et effectué', () => {
    expect(totalTodo(expenses)).toBe(86000);
    expect(totalDone(expenses)).toBe(4000);
  });
  it('trie', () => {
    const ids = (mode) => sortExpenses(expenses, mode, categories).map((e) => e.id);
    expect(ids('asc')).toEqual([3, 1, 2]);
    expect(ids('desc')).toEqual([2, 1, 3]);
    expect(ids('category')).toEqual([2, 1, 3]);
  });
  it('groupe par catégorie', () => {
    expect(groupByCategory(expenses, categories).map((g) => [g.name, g.total]))
      .toEqual([['Accessoires', 80000], ['Fournitures', 10000]]);
  });
});