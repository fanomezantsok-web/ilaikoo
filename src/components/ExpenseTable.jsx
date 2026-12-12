
import { formatAr } from '../utils/money.js';
import Thumb from './Thumb.jsx';

export default function ExpenseTable({ expenses, categories, onDone, onDelete }) {
  if (!expenses.length) return <p className="muted">Aucun produit à acheter ici.</p>;
  return (
    <div className="table-box">
      <table>
        <thead>
          <tr><th>Produit</th><th>Catégorie</th><th className="right">Prix estimé</th><th className="right">Actions</th></tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>
                <div className="row" style={{ flexWrap: 'nowrap' }}>
                  <Thumb imageId={e.imageId} />
                  <div><strong>{e.name}</strong><div className="muted">{e.description}</div></div>
                </div>
              </td>
              <td>{categories.find((c) => c.id === e.categoryId)?.name}</td>
              <td className="right"><strong>{formatAr(e.price)}</strong></td>
              <td className="right">
                <button type="button" className="green" onClick={() => onDone(e)}>✓ Effectuée</button>
                <button type="button" className="red" onClick={() => onDelete(e)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
