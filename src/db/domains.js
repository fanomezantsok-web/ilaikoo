import { db } from './db.js';

async function checkName(name, ignoreId) {
  const clean = name.trim();
  if (!clean) throw new Error('Le nom est obligatoire.');
  const all = await db.domains.toArray();
  if (all.some((d) => d.id !== ignoreId && d.name.toLowerCase() === clean.toLowerCase())) {
    throw new Error('Ce domaine existe déjà.');
  }
  return clean;
}

export function createDomain(name) {
  return db.transaction('rw', db.domains, async () =>
    db.domains.add({ name: await checkName(name), createdAt: new Date().toISOString() }));
}

export function renameDomain(id, name) {
  return db.transaction('rw', db.domains, async () =>
    db.domains.update(id, { name: await checkName(name, id) }));
}

// Efface le domaine, ses catégories et ses produits à faire ; garde les achats effectués.
export function deleteDomain(id) {
  return db.transaction('rw', db.domains, db.categories, db.expenses, db.images, async () => {
    const domain = await db.domains.get(id);
    const expenses = await db.expenses.where('domainId').equals(id).toArray();
    for (const e of expenses) {
      if (e.status === 'done') {
        await db.expenses.update(e.id, { domainId: null, categoryId: null, domainName: domain.name });
      } else {
        await db.expenses.delete(e.id);
        if (e.imageId) await db.images.delete(e.imageId);
      }
    }
    await db.categories.where('domainId').equals(id).delete();
    await db.domains.delete(id);
  });
}