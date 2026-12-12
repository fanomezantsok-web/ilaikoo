
import BackupStatus from '../components/BackupStatus.jsx';
import NameForm from '../components/NameForm.jsx';
import { createDomain } from '../db/domains.js';

export default function Lancement({ backup }) {
  return (
    <div className="center">
      <section className="card">
        <div className="brand">Ilaikoo<span>.</span></div>
        <h1>Créez votre premier domaine</h1>
        <p className="muted">Un domaine regroupe les dépenses d’un même projet.</p>
        <BackupStatus backup={backup} />
        <NameForm action="Créer le domaine" onSubmit={createDomain} />
      </section>
    </div>
  );
}
