import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.js';
import Confirm from './Confirm.jsx';
import Modal from './Modal.jsx';
import Transfer from './Transfer.jsx';

const LABELS = {
  none: 'Aucun dossier choisi',
  ok: '✓ Sauvegarde à jour',
  pending: 'Sauvegarde en attente',
  conflict: 'Ce dossier contient déjà une sauvegarde',
  error: 'Erreur de sauvegarde',
};

// Texte court affiché dans la barre latérale.
const SHORT = {
  none: 'Aucun dossier',
  ok: '✓ Sauvegardé',
  pending: '⚠ En attente',
  conflict: '⚠ Conflit',
  error: '⚠ Erreur',
};

export default function BackupStatus({ backup }) {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const domainCount = useLiveQuery(() => db.domains.count()) ?? 0;
  const { supported, status } = backup;
  const alert = supported && ['pending', 'conflict', 'error'].includes(status);

  return (
    <>
      <div className={alert ? 'backup alert' : 'backup'}>
        <div className="backup-line">
          <strong role="status">{supported ? SHORT[status] : 'Vos données'}</strong>
          <button type="button" className="link-btn" onClick={() => setOpen(true)}>Gérer</button>
        </div>
        {supported && status === 'pending' && (
          <button type="button" className="gold" onClick={backup.allow}>Autoriser</button>
        )}
      </div>

      {open && (
        <Modal title="Sauvegarde" className="compact" onClose={() => setOpen(false)}>
          <div className="backup-actions">
            {supported ? (
              <>
                <strong>{LABELS[status]}</strong>
                {backup.folderName && <span className="muted">Dossier : {backup.folderName}</span>}
                {backup.message && <span className="error">{backup.message}</span>}

                {status === 'pending' && (
                  <button type="button" className="gold" onClick={backup.allow}>Autoriser</button>
                )}

                {status === 'conflict' && domainCount > 0 && (
                  <button type="button" onClick={() => setConfirm('overwrite')}>
                    Garder les données de l’application
                  </button>
                )}

                <button type="button" onClick={backup.choose}>Choisir un dossier</button>

                {backup.folderName && (
                  <button type="button" onClick={() => setConfirm('restore')}>Restaurer</button>
                )}
              </>
            ) : (
              <span className="muted">Sauvegarde automatique dans un dossier : Chrome ou Edge sur PC.</span>
            )}

            <Transfer />
          </div>
          <div className="row">
            <button type="button" onClick={() => setOpen(false)}>Fermer</button>
          </div>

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
        </Modal>
      )}
    </>
  );
}
