import { db } from './db.js';

export function addExpense({ domainId, categoryId, name, price, description = '', image = null }) {
  if (!domainId || !categoryId) return Promise.reject(new Error('Choisissez une catégorie.'));
  if (!name.trim()) return Promise.reject(new Error('Le nom du produit est obligatoire.'));
  if (!(price > 0)) return Promise.reject(new Error('Le prix doit être un nombre entier supérieur à 0.'));
  return db.transaction('rw', db.expenses, db.images, async () => {
    const imageId = image ? await db.images.add({ blob: image }) : null;
    return db.expenses.add({
      domainId, categoryId, name: name.trim(), price, description: description.trim(), imageId,
      status: 'todo', createdAt: new Date().toISOString(), doneAt: null, domainName: null,
    });
  });
}

export function deleteExpense(id) {
  return db.transaction('rw', db.expenses, db.images, async () => {
    const e = await db.expenses.get(id);
    if (e?.imageId) await db.images.delete(e.imageId);
    await db.expenses.delete(id);
  });
}

export const markDone = (id) => db.expenses.update(id, { status: 'done', doneAt: new Date().toISOString() });

export async function restoreExpense(id) {
  const e = await db.expenses.get(id);
  if (!e?.domainId) throw new Error('Son projet a été supprimé.');
  return db.expenses.update(id, { status: 'todo', doneAt: null });
}
// Modifie le nom, la description et/ou le prix d'un produit.
export function updateExpense(id, { name, description, price }) {
  const changes = {};
  if (name !== undefined) {
    if (!name.trim()) return Promise.reject(new Error('Le nom du produit est obligatoire.'));
    changes.name = name.trim();
  }
  if (description !== undefined) changes.description = description.trim();
  if (price !== undefined) {
    if (!Number.isSafeInteger(price) || price <= 0) {
      return Promise.reject(new Error('Le prix doit être un nombre entier supérieur à 0.'));
    }
    changes.price = price;
  }
  return db.expenses.update(id, changes);
}

// Remplace l'image d'un produit et supprime l'ancienne.
export function replaceImage(id, image) {
  return db.transaction('rw', db.expenses, db.images, async () => {
    const e = await db.expenses.get(id);
    if (!e) throw new Error('Produit introuvable.');
    const imageId = await db.images.add({ blob: image });
    await db.expenses.update(id, { imageId });
    if (e.imageId) await db.images.delete(e.imageId);
  });
}