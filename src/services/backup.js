
import { db } from '../db/db.js';

const FILE = 'donnees.json';
const PREVIOUS = 'donnees-precedentes.json';

export const isSupported = () => 'showDirectoryPicker' in window;
export const getFolder = async () => (await db.settings.get('folder'))?.value ?? null;

export async function chooseFolder() {
  const handle = await window.showDirectoryPicker({ id: 'ilaikoo', mode: 'readwrite' });
  await db.settings.put({ key: 'folder', value: handle });
  await db.settings.delete('linked');
  return handle;
}

export const requestAccess = (handle) => handle.requestPermission({ mode: 'readwrite' });

async function readText(dir, name) {
  try {
    return await (await (await dir.getFileHandle(name)).getFile()).text();
  } catch (err) {
    if (err.name === 'NotFoundError') return null;
    throw err;
  }
}

async function writeFile(dir, name, content) {
  const writable = await (await dir.getFileHandle(name, { create: true })).createWritable();
  await writable.write(content);
  await writable.close();
}

async function write(dir) {
  const [domains, categories, expenses, images] = await Promise.all(
    [db.domains, db.categories, db.expenses, db.images].map((t) => t.toArray()));

  const folder = await dir.getDirectoryHandle('images', { create: true });
  for (const { id, blob } of images) {
    const name = `${id}.jpg`;
    let size = -1;
    try { size = (await (await folder.getFileHandle(name)).getFile()).size; } catch { /* nouveau fichier */ }
    if (size !== blob.size) await writeFile(folder, name, blob);
  }

  const old = await readText(dir, FILE);
  if (old) await writeFile(dir, PREVIOUS, old);
  await writeFile(dir, FILE, JSON.stringify({
    app: 'ilaikoo', version: 1, domains, categories, expenses, imageIds: images.map((i) => i.id),
  }, null, 2));
}

async function run(force) {
  const dir = await getFolder();
  if (!dir) return 'none';
  if ((await dir.queryPermission({ mode: 'readwrite' })) !== 'granted') return 'pending';
  const linked = await db.settings.get('linked');
  if (!linked && !force && (await readText(dir, FILE))) return 'conflict';
  await write(dir);
  await db.settings.put({ key: 'linked', value: true });
  return 'ok';
}

let queue = Promise.resolve();
export function backupNow({ force = false } = {}) {
  queue = queue.then(() => run(force)).catch((err) => {
    console.error(err);
    return 'error';
  });
  return queue;
}

export async function restore() {
  const dir = await getFolder();
  const text = dir && (await readText(dir, FILE));
  if (!text) throw new Error('Aucune sauvegarde dans ce dossier.');
  const data = JSON.parse(text);
  const tables = ['domains', 'categories', 'expenses', 'imageIds'];
  if (data.app !== 'ilaikoo' || !tables.every((k) => Array.isArray(data[k]))) {
    throw new Error("Ce fichier n'est pas une sauvegarde Ilaikoo.");
  }

  const images = [];
  if (data.imageIds.length) {
    const folder = await dir.getDirectoryHandle('images');
    for (const id of data.imageIds) {
      const file = await (await folder.getFileHandle(`${id}.jpg`)).getFile();
      images.push({ id, blob: new Blob([await file.arrayBuffer()], { type: 'image/jpeg' }) });
    }
  }

  await db.transaction('rw', db.domains, db.categories, db.expenses, db.images, db.settings, async () => {
    await Promise.all([db.domains, db.categories, db.expenses, db.images].map((t) => t.clear()));
    await db.domains.bulkAdd(data.domains);
    await db.categories.bulkAdd(data.categories);
    await db.expenses.bulkAdd(data.expenses);
    await db.images.bulkAdd(images);
    await db.settings.put({ key: 'linked', value: true });
  });
}
