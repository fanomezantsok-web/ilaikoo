import { useRef, useState } from 'react';
import { db } from '../db/db.js';
import { replaceImage } from '../db/expenses.js';
import { resizeImage } from '../services/images.js';
import ProductCard from './ProductCard.jsx';

export default function ExpenseGrid({ expenses, categories, onDone, onDelete }) {
  const fileInput = useRef(null);
  const target = useRef(null); // produit dont on change l'image
  const [menuId, setMenuId] = useState(null);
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
          <ProductCard
            key={e.id}
            expense={e}
            categoryName={categories.find((c) => c.id === e.categoryId)?.name}
            menuOpen={menuId === e.id}
            onMenu={() => setMenuId(menuId === e.id ? null : e.id)}
            onChangeImage={() => chooseImage(e)}
            onDownloadImage={() => downloadImage(e)}
            onDone={onDone}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}