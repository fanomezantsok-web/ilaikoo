import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { createCategory } from '../src/db/categories.js';
import { db } from '../src/db/db.js';
import { createDomain, deleteDomain, renameDomain } from '../src/db/domains.js';
import { addExpense, markDone, restoreExpense } from '../src/db/expenses.js';

beforeEach(async () => {
  await db.delete();
  await db.open();
});

async function sample() {
  const domainId = await createDomain('Apprentissage');
  const categoryId = await createCategory(domainId, 'Fournitures');
  const base = { domainId, categoryId };
  const pen = await addExpense({ ...base, name: 'Stylo', price: 1000 });
  const pad = await addExpense({ ...base, name: 'Bloc-notes', price: 2000 });
  return { domainId, categoryId, pen, pad };
}

describe('base de données', () => {
  it('refuse deux domaines de même nom', async () => {
    await createDomain('Outfits');
    await expect(createDomain('outfits')).rejects.toThrow('existe déjà');
  });
  it('renomme un domaine sans perdre son contenu', async () => {
    const { domainId } = await sample();
    await renameDomain(domainId, 'Études');
    expect(await db.expenses.where('domainId').equals(domainId).count()).toBe(2);
  });
  it('réutilise une catégorie existante', async () => {
    const { domainId, categoryId } = await sample();
    expect(await createCategory(domainId, 'fournitures')).toBe(categoryId);
  });
  it('supprime un domaine en gardant les achats effectués', async () => {
    const { domainId, pen } = await sample();
    await markDone(pen);
    await deleteDomain(domainId);
    const left = await db.expenses.toArray();
    expect(left).toHaveLength(1);
    expect(left[0].domainName).toBe('Apprentissage');
    await expect(restoreExpense(pen)).rejects.toThrow('supprimé');
  });
});