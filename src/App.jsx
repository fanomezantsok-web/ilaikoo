
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import Sidebar from './components/Sidebar.jsx';
import { db } from './db/db.js';
import { useBackup } from './hooks/useBackup.js';
import Accueil from './pages/Accueil.jsx';
import Domaine from './pages/Domaine.jsx';
import Historique from './pages/Historique.jsx';
import Lancement from './pages/Lancement.jsx';

export default function App() {
  const domains = useLiveQuery(() => db.domains.toArray());
  const expenses = useLiveQuery(() => db.expenses.toArray());
  const backup = useBackup();

  if (!domains || !expenses) return null; // chargement
  // Premier lancement : ni domaine, ni historique.
  if (!domains.length && !expenses.length) return <Lancement backup={backup} />;

  const data = { domains, expenses };
  return (
    <HashRouter>
      <div className="layout">
        <Sidebar backup={backup} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Accueil {...data} />} />
            <Route path="/domaine/:id" element={<Domaine {...data} />} />
            <Route path="/historique" element={<Historique {...data} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
