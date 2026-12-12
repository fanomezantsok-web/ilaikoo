
import { NavLink } from 'react-router-dom';
import BackupStatus from './BackupStatus.jsx';

export default function Sidebar({ backup }) {
  return (
    <nav className="sidebar">
      <div className="brand">Ilaikoo<span>.</span></div>
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/historique">Historique</NavLink>
      <BackupStatus backup={backup} />
    </nav>
  );
}
