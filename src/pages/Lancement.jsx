
import BackupStatus from '../components/BackupStatus.jsx';
import NameForm from '../components/NameForm.jsx';
import { createDomain } from '../db/domains.js';

export default function Lancement({ backup }) {
  return (
    <div className="center">
      <section className="card">
        <div className="brand">Ilaikoo<span>.</span></div>
        <h1>Créez votre premier projet</h1>
        <p className="muted">Un projet regroupe les dépenses qui vont ensemble.</p>
        <NameForm action="Créer le projet" onSubmit={createDomain} />
        <p className="muted">Vous avez déjà une sauvegarde ? Utilisez « Gérer ».</p>
        <BackupStatus backup={backup} />
      </section>
    </div>
  );
}
