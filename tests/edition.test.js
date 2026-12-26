import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { createCategory } from '../src/db/categories.js';
import { db } from '../src/db/db.js';
import { createDomain } from '../src/db/domains.js';
import { addExpense, replaceImage, updateExpense } from '../src/db/expenses.js';

const blob = (n) => new Blob([new Uint8Array([n])], { type: 'image/jpeg' });

async function product(image = null) {
  const domainId = await createDomain('Outfits');
  const categoryId = await createCategory(domainId, 'Chaussures');
  return addExpense({ domainId, categoryId, name: 'Baskets', price: 90000, description: 'Blanches', image });
}

beforeEach(async () => {
  await db.delete();
  await db.open();
});

describe('modification d’un produit', () => {
  it('renomme et change la description sans toucher au prix', async () => {
    const id = await product();
    await updateExpense(id, { name: '  Sneakers ' });
    await updateExpense(id, { description: '' });
    const e = await db.expenses.get(id);
    expect([e.name, e.description, e.price]).toEqual(['Sneakers', '', 90000]);
  });

  it('modifie le prix et refuse un prix invalide', async () => {
    const id = await product();
    await updateExpense(id, { name: 'Baskets', description: 'Blanches', price: 120000 });
    expect((await db.expenses.get(id)).price).toBe(120000);
    await expect(updateExpense(id, { price: 0 })).rejects.toThrow('prix');
    await expect(updateExpense(id, { price: 1.5 })).rejects.toThrow('prix');
    expect((await db.expenses.get(id)).price).toBe(120000);
  });

  it('refuse un nom vide', async () => {
    const id = await product();
    await expect(updateExpense(id, { name: '  ' })).rejects.toThrow('obligatoire');
    expect((await db.expenses.get(id)).name).toBe('Baskets');
  });

  it('remplace l’image et supprime l’ancienne', async () => {
    const id = await product(blob(1));
    const oldId = (await db.expenses.get(id)).imageId;
    await replaceImage(id, blob(2));
    const { imageId } = await db.expenses.get(id);
    expect(imageId).not.toBe(oldId);
    expect(await db.images.get(oldId)).toBeUndefined();
    expect(await db.images.count()).toBe(1);
  });

  it('ajoute une image à un produit qui n’en avait pas', async () => {
    const id = await product();
    await replaceImage(id, blob(3));
    expect((await db.expenses.get(id)).imageId).toBeTruthy();
    expect(await db.images.count()).toBe(1);
  });
});