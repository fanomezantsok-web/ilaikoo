import { useState } from 'react';
import Modal from './Modal.jsx';

// Fenêtre pour modifier un texte : le nom ou la description d'un produit.
export default function EditText({ title, label, initial, multiline = false, onSave, onClose }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      await onSave(value);
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit}>
        <label>{label}
          {multiline
            ? <textarea rows="4" value={value} onChange={(e) => setValue(e.target.value)} autoFocus />
            : <input value={value} onChange={(e) => setValue(e.target.value)} autoFocus />}
        </label>
        {error && <div className="error">{error}</div>}
        <div className="row">
          <button type="button" onClick={onClose}>Annuler</button>
          <button type="submit" className="gold">Enregistrer</button>
        </div>
      </form>
    </Modal>
  );
}