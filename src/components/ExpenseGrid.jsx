import { useRef, useState } from 'react';
import { db } from '../db/db.js';
import { replaceImage, updateExpense } from '../db/expenses.js';
import { resizeImage } from '../services/images.js';
import { formatAr } from '../utils/money.js';
import EditText from './EditText.jsx';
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

export default function ExpenseGrid({ expenses, categories, onDone, onDelete }) {
  const fileInput = useRef(null);
  const target = useRef(null); // produit dont on change l'image
  const [menuId, setMenuId] = useState(null);
  const [edit, setEdit] = useState(null); // { expense, field }
  const [error, setError] = useState('');

  if (!expenses.length) return <p className="muted">Aucun produit à acheter ici.</p>;

  function chooseImage(e) {
    setMenuId(null);
    target.current = e;
    fileInput.current.click();
  }

  async function onImagePicked(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file || !target.current) return;
    setError('');
    try {
      await replaceImage(target.current.id, await resizeImage(file));
    } catch (err) {
      setError(err.message);
    }
  }

  async function downloadImage(e) {
    setMenuId(null);
    const image = await db.images.get(e.imageId);
    if (!image) return;
    const url = URL.createObjectURL(image.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${e.name.replace(/[\\/:*?"<>|]/g, '-')}.jpg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={onImagePicked} />

      <div className="product-grid">
        {expenses.map((e) => (
          <article className="product" key={e.id}>
            <div className="product-media">
              <Thumb imageId={e.imageId} className="product-image" />
              <button type="button" className="product-menu-btn" aria-label="Options de l’image"
                onClick={() => setMenuId(menuId === e.id ? null : e.id)}>⋮</button>
              {menuId === e.id && (
                <>
                  <button type="button" className="menu-backdrop" aria-label="Fermer" onClick={() => setMenuId(null)} />
                  <div className="product-menu">
                    <button type="button" onClick={() => chooseImage(e)}>Changer l’image</button>
                    {e.imageId && <button type="button" onClick={() => downloadImage(e)}>Télécharger l’image</button>}
                  </div>
                </>
              )}
            </div>

            <div className="product-body">
              <span className="product-category">{categories.find((c) => c.id === e.categoryId)?.name}</span>
              <div className="product-line">
                <h3>{e.name}</h3>
                <button type="button" className="icon-btn" aria-label="Renommer" title="Renommer"
                  onClick={() => setEdit({ expense: e, field: 'name' })}><Pencil /></button>
              </div>
              <div className="product-line">
                <p className="muted">{e.description || 'Aucune description'}</p>
                <button type="button" className="icon-btn" aria-label="Modifier la description" title="Modifier la description"
                  onClick={() => setEdit({ expense: e, field: 'description' })}><Pencil /></button>
              </div>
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

      {edit?.field === 'name' && (
        <EditText title="Renommer le produit" label="Nom du produit" initial={edit.expense.name}
          onSave={(name) => updateExpense(edit.expense.id, { name })} onClose={() => setEdit(null)} />
      )}
      {edit?.field === 'description' && (
        <EditText title="Modifier la description" label="Description" initial={edit.expense.description ?? ''} multiline
          onSave={(description) => updateExpense(edit.expense.id, { description })} onClose={() => setEdit(null)} />
      )}
    </>
  );
}