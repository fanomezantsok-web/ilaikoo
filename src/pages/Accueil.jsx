
import { useState } from 'react';
import Confirm from '../components/Confirm.jsx';
import DomainCard from '../components/DomainCard.jsx';
import Modal from '../components/Modal.jsx';
import NameForm from '../components/NameForm.jsx';
import { createDomain, deleteDomain, renameDomain } from '../db/domains.js';
import { formatAr } from '../utils/money.js';
import { totalTodo } from '../utils/totals.js';

export default function Accueil({ domains, expenses }) {
  const [dialog, setDialog] = useState(null); // { type, domain }
  const close = () => setDialog(null);
  const count = expenses.filter((e) => e.status === 'todo').length;

  return (
    <>
      <section className="hero">
        <div className="hero-label">Total général à dépenser</div>
        <div className="amount">{formatAr(totalTodo(expenses))}</div>
        <div className="hero-count">{domains.length} projet(s) · {count} produit(s)</div>
      </section>
      <div className="row between page-head">
        <h1 className="page-title">Mes projets</h1>
        <button type="button" className="gold" onClick={() => setDialog({ type: 'create' })}>+ Nouveau projet</button>
      </div>
      <div className="grid">
        {domains.map((d) => (
          <DomainCard key={d.id} domain={d} expenses={expenses.filter((e) => e.domainId === d.id)}
            onRename={() => setDialog({ type: 'rename', domain: d })}
            onDelete={() => setDialog({ type: 'delete', domain: d })} />
        ))}
      </div>

      {dialog?.type === 'create' && (
        <Modal title="Nouveau projet" onClose={close}>
          <NameForm action="Créer" onCancel={close} onSubmit={async (name) => { await createDomain(name); close(); }} />
        </Modal>
      )}
      {dialog?.type === 'rename' && (
        <Modal title="Renommer le projet" onClose={close}>
          <NameForm initial={dialog.domain.name} action="Enregistrer" onCancel={close}
            onSubmit={async (name) => { await renameDomain(dialog.domain.id, name); close(); }} />
        </Modal>
      )}
      {dialog?.type === 'delete' && (
        <Confirm title={`Supprimer « ${dialog.domain.name} » ?`} tone="red" action="Supprimer le projet"
          text="Ses produits à acheter et ses catégories seront effacés. Les achats effectués restent dans l’historique."
          onConfirm={() => deleteDomain(dialog.domain.id)} onClose={close} />
      )}
    </>
  );
}
