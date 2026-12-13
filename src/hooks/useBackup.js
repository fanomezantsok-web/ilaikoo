
import { useCallback, useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.js';
import { backupNow, chooseFolder, getFolder, isSupported, requestAccess, restore } from '../services/backup.js';

export function useBackup() {
  const [status, setStatus] = useState('none');
  const [message, setMessage] = useState('');

  // Change dès qu'une donnée change.
  const signature = useLiveQuery(async () =>
    JSON.stringify(await Promise.all([db.domains.toArray(), db.categories.toArray(), db.expenses.toArray()])));
  const folderName = useLiveQuery(async () => (await getFolder())?.name ?? '');

  useEffect(() => {
    if (signature === undefined || !isSupported()) return;
    const timer = setTimeout(async () => setStatus(await backupNow()), 500);
    return () => clearTimeout(timer);
  }, [signature]);

  const attempt = useCallback(async (action) => {
    setMessage('');
    try {
      await action();
    } catch (err) {
      if (err.name !== 'AbortError') setMessage(err.message);
    }
  }, []);

  return {
    supported: isSupported(),
    status,
    message,
    folderName,
    choose: () => attempt(async () => { await chooseFolder(); setStatus(await backupNow()); }),
    allow: () => attempt(async () => { await requestAccess(await getFolder()); setStatus(await backupNow()); }),
    overwrite: () => attempt(async () => setStatus(await backupNow({ force: true }))),
    restore: () => attempt(async () => {
      const dir = await getFolder();
      if (!dir) throw new Error('Choisissez d’abord le dossier.');
      await requestAccess(dir);
      await restore();
      setStatus(await backupNow());
    }),
  };
}
