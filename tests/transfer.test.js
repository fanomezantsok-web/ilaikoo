import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../src/db/db.js';
import { applyBackup, exportData, readBackup } from '../src/services/transfer.js';

const bytes = new Uint8Array([255, 216, 1, 2, 3]);
const data = {
  app: 'ilaikoo', version: 1,
  domains: [{ id: 3, name: 'Outfits' }],
  categories: [{ id: 4, domainId: 3, name: 'Chaussures' }],
  expenses: [{ id: 5, domainId: 3, categoryId: 4, name: 'Baskets', price: 90000, imageId: 7, status: 'todo' }],
  imageIds: [7],
};

function inFolder(path, content) {
  const file = new File([content], path.split('/').pop());
  Object.defineProperty(file, 'webkitRelativePath', { value: path });
  return file;
}

const folder = () => [
  inFolder('Ilaikoo/donnees-precedentes.json', '{}'),
  inFolder('Ilaikoo/donnees.json', JSON.stringify(data)),
  inFolder('Ilaikoo/images/7.jpg', bytes),
];

const imageBytes = async (blob) => new Uint8Array(await blob.arrayBuffer());

beforeEach(async () => {
  await db.delete();
  await db.open();
});

describe('importation et exportation', () => {
  it('importe le dossier de sauvegarde du PC', async () => {
    await db.domains.add({ name: 'Ancien' });
    await applyBackup(await readBackup(folder()));
    expect(await db.domains.toArray()).toEqual(data.domains);
    expect(await db.expenses.toArray()).toEqual(data.expenses);
    expect(await imageBytes((await db.images.get(7)).blob)).toEqual(bytes);
  });

  it('retrouve tout après un export puis un import', async () => {
    await applyBackup(await readBackup(folder()));
    const text = await exportData();
    await db.delete();
    await db.open();
    await applyBackup(await readBackup([new File([text], 'sauvegarde.json')]));
    expect(await db.categories.toArray()).toEqual(data.categories);
    expect(await imageBytes((await db.images.get(7)).blob)).toEqual(bytes);
  });

  it('refuse un fichier étranger ou une image manquante', async () => {
    await expect(readBackup([new File(['bonjour'], 'a.json')])).rejects.toThrow('pas une sauvegarde');
    await expect(readBackup(folder().slice(0, 2))).rejects.toThrow('7.jpg');
  });
});