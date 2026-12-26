
import { Link } from 'react-router-dom';
import { formatAr } from '../utils/money.js';
import { totalTodo } from '../utils/totals.js';
import Menu from './Menu.jsx';

export default function DomainCard({ domain, expenses, onRename, onDelete }) {
  const count = expenses.filter((e) => e.status === 'todo').length;
  return (
    <article className="card project">
      <div className="project-head">
        <h2>{domain.name}</h2>
        <Menu className="project-menu" label={`Options du projet ${domain.name}`} items={[
          { label: 'Renommer', onClick: onRename },
          { label: 'Supprimer', tone: 'red', onClick: onDelete },
        ]} />
      </div>
      <div>
        <div className="amount">{formatAr(totalTodo(expenses))}</div>
        <div className="project-count">{count} produit(s) à acheter</div>
      </div>
      <Link className="btn gold" to={`/projet/${domain.id}`}>Ouvrir</Link>
    </article>
  );
}
