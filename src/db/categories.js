import { db } from './db.js';

// Renvoie l'id de la catégorie ; réutilise celle qui porte déjà ce nom dans le domaine.
export function createCategory(domainId, name) {
  const clean = name.trim();
  if (!clean) return Promise.reject(new Error('Le nom de la catégorie est obligatoire.'));
  return db.transaction('rw', db.categories, async () => {
    const list = await db.categories.where('domainId').equals(domainId).toArray();
    const found = list.find((c) => c.name.toLowerCase() === clean.toLowerCase());
    return found ? found.id : db.categories.add({ domainId, name: clean });
  });
}