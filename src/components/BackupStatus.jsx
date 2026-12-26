import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.js';
import Confirm from './Confirm.jsx';
import Transfer from './Transfer.jsx';

const LABELS = {
  none: 'Aucun dossier choisi',
  ok: '✓ Sauvegarde à jour',
  pending: 'Sauvegarde en attente',
  conflict: 'Ce dossier contient déjà une sauvegarde',
  error: 'Erreur de sauvegarde',
};

export default function BackupStatus({ backup }) {
  const [confirm, setConfirm] = useState(null);
  const domainCount = useLiveQuery(() => db.domains.count()) ?? 0;

  if (!backup.supported) {
    return (
      <div className="backup">
        <span className="muted">Sauvegarde automatique dans un dossier : Chrome ou Edge sur PC.</span>
        <Transfer />
      </div>
    );
  }

  return (
    <div className="backup">
      <strong>{LABELS[backup.status]}</strong>
      {backup.folderName && <span className="muted">Dossier : {backup.folderName}</span>}
      {backup.message && <span className="error">{backup.message}</span>}

      {backup.status === 'pending' && (
        <button type="button" className="gold" onClick={backup.allow}>Autoriser</button>
      )}

      {backup.status === 'conflict' && domainCount > 0 && (
        <button type="button" onClick={() => setConfirm('overwrite')}>
          Garder les données de l’application
        </button>
      )}

      <button type="button" onClick={backup.choose}>Choisir un dossier</button>

      {backup.folderName && (
        <button type="button" onClick={() => setConfirm('restore')}>Restaurer</button>
      )}

      <Transfer />

      {confirm === 'restore' && (
        <Confirm
          title="Restaurer la sauvegarde ?"
          text="Les données actuelles de l’application seront remplacées par celles du dossier."
          action="Restaurer"
          onConfirm={backup.restore}
          onClose={() => setConfirm(null)}
        />
      )}

      {confirm === 'overwrite' && (
        <Confirm
          title="Remplacer la sauvegarde ?"
          text="La sauvegarde du dossier sera remplacée par les données de l’application."
          action="Remplacer"
          tone="red"
          onConfirm={backup.overwrite}
          onClose={() => setConfirm(null)}
        />
      )}
    </div>
  );
}