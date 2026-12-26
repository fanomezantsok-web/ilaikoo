import { useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.js';
import { applyBackup, exportData, readBackup } from '../services/transfer.js';
import Confirm from './Confirm.jsx';


export default function Transfer() {
  const fileInput = useRef(null);
  const [pending, setPending] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const hasData = useLiveQuery(async () => (await db.domains.count()) + (await db.expenses.count()) > 0);

  async function attempt(action) {
    setMessage('');
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
  }

  function pick(event) {
    const files = Array.from(event.target.files);
    event.target.value = ''; // permet de choisir à nouveau le même fichier
    if (files.length) attempt(async () => setPending(await readBackup(files)));
  }

  const download = () => attempt(async () => {
    const url = URL.createObjectURL(new Blob([await exportData()], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `ilaikoo-sauvegarde-${new Date().toLocaleDateString('fr-CA')}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });

  return (
    <div className="transfer">
        <div className="transfer-title">Transfert de données</div>
      <button type="button" className="transfer-btn" onClick={() => fileInput.current.click()}>⬆ Importer un fichier</button>
      {hasData && <button type="button" className="transfer-btn" onClick={download}>⬇ Exporter en un fichier</button>}

      <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={pick} />

      {message && <span className="muted">{message}</span>}
      {error && <span className="error">{error}</span>}

      {pending && (
        <Confirm
          title="Importer ces données ?"
          text={`La sauvegarde contient ${pending.domains.length} projet(s) et ${pending.expenses.length} dépense(s). Elle remplacera les données actuelles de cet appareil.`}
          action="Importer"
          onConfirm={() => attempt(async () => {
            await applyBackup(pending);
            setMessage('✓ Importation terminée');
          })}
          onClose={() => setPending(null)}
        />
      )}
    </div>
  );
}