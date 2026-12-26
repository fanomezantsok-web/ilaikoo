import { db } from '../db/db.js';

// Import et export manuels : fonctionnent aussi sur iPhone et Android.
const TABLES = ['domains', 'categories', 'expenses'];

async function toBase64(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

const toBlob = (base64) =>
  new Blob([Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))], { type: 'image/jpeg' });

/** Toutes les données, images comprises, dans un seul texte JSON. */
export async function exportData() {
  const [domains, categories, expenses, images] = await Promise.all(
    [db.domains, db.categories, db.expenses, db.images].map((t) => t.toArray()));
  const encoded = [];
  for (const { id, blob } of images) encoded.push({ id, data: await toBase64(blob) });
  return JSON.stringify({
    app: 'ilaikoo', version: 1, domains, categories, expenses,
    imageIds: images.map((i) => i.id), images: encoded,
  });
}

function parse(text) {
  let data;
  try { data = JSON.parse(text); } catch { data = null; }
  if (data?.app !== 'ilaikoo' || ![...TABLES, 'imageIds'].every((k) => Array.isArray(data[k]))) {
    throw new Error("Ce fichier n'est pas une sauvegarde Ilaikoo.");
  }
  return data;
}

const pathOf = (file) => file.webkitRelativePath || file.name;

/**
 * Lit et vérifie les fichiers choisis, sans rien modifier.
 * Accepte un fichier exporté, ou le dossier de sauvegarde du PC.
 */
export async function readBackup(fileList) {
  const files = Array.from(fileList);
  // Dans un dossier : le donnees.json le moins profond. Sinon : le fichier choisi.
  const main = files.length === 1
    ? files[0]
    : files.filter((f) => f.name === 'donnees.json')
      .sort((a, b) => pathOf(a).length - pathOf(b).length)[0];
  if (!main) throw new Error('Aucun fichier donnees.json dans ce dossier.');

  const data = parse(await main.text());
  const root = pathOf(main).slice(0, -main.name.length);
  const images = [];
  for (const id of data.imageIds) {
    const inside = data.images?.find((i) => i.id === id);
    if (inside) {
      images.push({ id, blob: toBlob(inside.data) });
      continue;
    }
    const file = files.find((f) => pathOf(f) === `${root}images/${id}.jpg`);
    if (!file) {
      throw new Error(`Image ${id}.jpg introuvable. Importez le dossier complet, pas seulement donnees.json.`);
    }
    images.push({ id, blob: new Blob([await file.arrayBuffer()], { type: 'image/jpeg' }) });
  }

  return { domains: data.domains, categories: data.categories, expenses: data.expenses, images };
}

/** Remplace les données de l'application. Tout réussit, ou rien ne change. */
export async function applyBackup(backup) {
  const names = [...TABLES, 'images'];
  await db.transaction('rw', names.map((n) => db[n]), async () => {
    for (const name of names) {
      await db[name].clear();
      await db[name].bulkAdd(backup[name]);
    }
  });
}