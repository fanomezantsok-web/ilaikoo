
import { expect, it } from 'vitest';
import { buildPdf } from '../src/services/pdf.js';

it('écrit le total des produits à faire dans le PDF', () => {
  const doc = buildPdf(
    { name: 'Apprentissage' },
    [{ id: 1, name: 'Fournitures' }],
    [
      { categoryId: 1, name: 'Stylo', price: 1000000, status: 'todo', description: 'Bleu' },
      { categoryId: 1, name: 'Ancien', price: 5000, status: 'done', description: '' },
    ],
  );

  const text = doc.output();

  expect(text).toContain('1 000 000 Ar');
  expect(text).not.toContain('Ancien');
});
