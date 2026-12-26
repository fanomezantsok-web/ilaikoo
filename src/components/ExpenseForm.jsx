
import { useState } from 'react';
import { createCategory } from '../db/categories.js';
import { addExpense } from '../db/expenses.js';
import { resizeImage } from '../services/images.js';
import { parsePrice } from '../utils/money.js';
import ImagePicker from './ImagePicker.jsx';
import Modal from './Modal.jsx';

export default function ExpenseForm({ domain, categories, onClose }) {
  const [form, setForm] = useState({ name: '', category: '', price: '', description: '' });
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
    if (!form.category.trim()) return setError('Choisissez ou écrivez une catégorie.');
    setSaving(true);
    try {
      const image = file ? await resizeImage(file) : null;
      // Réutilise la catégorie du même nom, sinon la crée.
      const categoryId = await createCategory(domain.id, form.category);
      await addExpense({ domainId: domain.id, categoryId, name: form.name, price, description: form.description, image });
      onClose();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={`Nouveau produit : ${domain.name}`} className="wide" onClose={onClose}>
      <form onSubmit={submit}>
        <div className="product-form">
          <ImagePicker file={file} onChange={setFile} />
          <div className="product-fields">
            <label>Nom du produit
              <input value={form.name} onChange={set('name')} />
            </label>
            <div className="field-pair">
              <label>Catégorie
                <input className="combo" list="categories" value={form.category} onChange={set('category')}
                  placeholder="Choisir ou écrire" autoComplete="off" />
              </label>
              <datalist id="categories">
                {categories.map((c) => <option key={c.id} value={c.name} />)}
              </datalist>
              <label>Prix estimé (Ar)
                <input value={form.price} onChange={set('price')} inputMode="numeric" />
              </label>
            </div>
            <label>Description (facultatif)
              <textarea rows="3" value={form.description} onChange={set('description')} />
            </label>
          </div>
        </div>
        {error && <div className="error" role="alert">{error}</div>}
        <div className="row">
          <button type="button" onClick={onClose}>Annuler</button>
          <button type="submit" className="gold" disabled={saving}>Enregistrer le produit</button>
        </div>
      </form>
    </Modal>
  );
}
