
import { useState } from 'react';
import { createCategory } from '../db/categories.js';
import { addExpense } from '../db/expenses.js';
import { resizeImage } from '../services/images.js';
import { parsePrice } from '../utils/money.js';
import Modal from './Modal.jsx';

export default function ExpenseForm({ domain, categories, onClose }) {
  const [form, setForm] = useState({ name: '', categoryId: '', newCategory: '', price: '', description: '' });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    const price = parsePrice(form.price);
    if (!form.name.trim()) return setError('Le nom du produit est obligatoire.');
    if (!price) return setError('Le prix doit être un nombre entier supérieur à 0.');
    if (!form.categoryId && !form.newCategory.trim()) return setError('Choisissez ou créez une catégorie.');
    setSaving(true);
    try {
      const image = file ? await resizeImage(file) : null;
      const categoryId = form.newCategory.trim()
        ? await createCategory(domain.id, form.newCategory)
        : Number(form.categoryId);
      await addExpense({ domainId: domain.id, categoryId, name: form.name, price, description: form.description, image });
      onClose();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={`Nouveau produit : ${domain.name}`} onClose={onClose}>
      <form onSubmit={submit}>
        <label>Image (facultatif)
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] ?? null)} />
        </label>
        <label>Nom du produit
          <input value={form.name} onChange={set('name')} />
        </label>
        <label>Catégorie
          <select value={form.categoryId} onChange={set('categoryId')}>
            <option value="">— Choisir —</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Ou nouvelle catégorie
          <input value={form.newCategory} onChange={set('newCategory')} placeholder="Accessoires" />
        </label>
        <label>Prix estimé (Ar)
          <input value={form.price} onChange={set('price')} inputMode="numeric" />
        </label>
        <label>Description (facultatif)
          <textarea rows="3" value={form.description} onChange={set('description')} />
        </label>
        {error && <div className="error">{error}</div>}
        <div className="row">
          <button type="button" onClick={onClose}>Annuler</button>
          <button type="submit" className="gold" disabled={saving}>Enregistrer le produit</button>
        </div>
      </form>
    </Modal>
  );
}
