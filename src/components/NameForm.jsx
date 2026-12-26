
import { useState } from 'react';

// Formulaire "un nom" : créer ou renommer un domaine.
export default function NameForm({ initial = '', action, onSubmit, onCancel }) {
  const [name, setName] = useState(initial);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      await onSubmit(name);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="name-form">
      <label>Nom du projet
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Apprentissage" autoFocus />
      </label>
      {error && <div className="error" role="alert">{error}</div>}
      <div className="row">
        {onCancel && <button type="button" onClick={onCancel}>Annuler</button>}
        <button type="submit" className="gold">{action}</button>
      </div>
    </form>
  );
}
