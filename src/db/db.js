import Dexie from 'dexie';

export const db = new Dexie('ilaikoo');

// Seuls les champs indexés sont listés ; les autres sont enregistrés quand même.
db.version(1).stores({
  domains: '++id, name',
  categories: '++id, domainId',
  expenses: '++id, domainId, status',
  images: '++id',
  settings: 'key',
});