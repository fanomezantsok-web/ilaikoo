
import { formatAr } from '../utils/money.js';
import Thumb from './Thumb.jsx';

export default function ExpenseGrid({ expenses, categories, onDone, onDelete }) {
  if (!expenses.length) return <p className="muted">Aucun produit à acheter ici.</p>;

  return (
    <div className="product-grid">
      {expenses.map((e) => (
        <article className="product" key={e.id}>
          <Thumb imageId={e.imageId} className="product-image" />
          <div className="product-body">
            <span className="product-category">{categories.find((c) => c.id === e.categoryId)?.name}</span>
            <h3>{e.name}</h3>
            {e.description && <p className="muted">{e.description}</p>}
            <div className="product-footer">
              <strong className="product-price">{formatAr(e.price)}</strong>
              <div className="product-actions">
                <button type="button" className="green" onClick={() => onDone(e)}>✓ Effectuée</button>
                <button type="button" className="red" onClick={() => onDelete(e)}>Supprimer</button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
