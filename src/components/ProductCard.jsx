import { useState } from 'react';
import { updateExpense } from '../db/expenses.js';
import { formatAr, parsePrice } from '../utils/money.js';
import Thumb from './Thumb.jsx';

function Pencil() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export default function ProductCard({
  expense: e, categoryName, menuOpen, onMenu, onChangeImage, onDownloadImage, onDone, onDelete,
}) {
  const [form, setForm] = useState(null); // null = lecture, sinon = modification
  const [error, setError] = useState('');
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  function start() {
    setError('');
    setForm({ name: e.name, description: e.description ?? '', price: String(e.price) });
  }

  async function save(event) {
    event.preventDefault();
    const price = parsePrice(form.price);
    if (!price) return setError('Le prix doit être un nombre entier supérieur à 0.');
    try {
      await updateExpense(e.id, { name: form.name, description: form.description, price });
      setForm(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <article className="product">
      <div className="product-media">
        <Thumb imageId={e.imageId} className="product-image" />
        <button type="button" className="product-menu-btn" aria-label="Options de l’image" onClick={onMenu}>⋮</button>
        {menuOpen && (
          <>
            <button type="button" className="menu-backdrop" aria-label="Fermer" onClick={onMenu} />
            <div className="product-menu">
              <button type="button" onClick={onChangeImage}>Changer l’image</button>
              {e.imageId && <button type="button" onClick={onDownloadImage}>Télécharger l’image</button>}
            </div>
          </>
        )}
      </div>

      {form ? (
        <form className="product-body" onSubmit={save}>
          <div className="product-top">
            <span className="product-category">{categoryName}</span>
            <div className="product-top-actions">
              <button type="submit" className="gold">Enregistrer</button>
              <button type="button" aria-label="Annuler" title="Annuler" onClick={() => setForm(null)}>✕</button>
            </div>
          </div>
          <label>Nom du produit
            <input value={form.name} onChange={set('name')} autoFocus />
          </label>
          <label>Description
            <textarea rows="3" value={form.description} onChange={set('description')} />
          </label>
          <label>Prix estimé (Ar)
            <input value={form.price} onChange={set('price')} inputMode="numeric" />
          </label>
          {error && <div className="error">{error}</div>}
        </form>
      ) : (
        <div className="product-body">
          <div className="product-top">
            <span className="product-category">{categoryName}</span>
            <button type="button" className="icon-btn" aria-label="Modifier le produit" title="Modifier le produit"
              onClick={start}><Pencil /></button>
          </div>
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
      )}
    </article>
  );
}