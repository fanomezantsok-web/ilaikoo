
import { Link } from 'react-router-dom';
import { formatAr } from '../utils/money.js';
import { totalTodo } from '../utils/totals.js';

export default function DomainCard({ domain, expenses, onRename, onDelete }) {
  const count = expenses.filter((e) => e.status === 'todo').length;
  return (
    <article className="card">
      <h2 style={{ margin: 0 }}>{domain.name}</h2>
      <div className="amount" style={{ color: 'var(--gold)' }}>{formatAr(totalTodo(expenses))}</div>
      <div className="muted">{count} produit(s) à acheter</div>
      <div className="row">
        <Link className="btn gold" to={`/domaine/${domain.id}`}>Ouvrir</Link>
        <button type="button" onClick={onRename}>Renommer</button>
        <button type="button" className="red" onClick={onDelete}>Supprimer</button>
      </div>
    </article>
  );
}
