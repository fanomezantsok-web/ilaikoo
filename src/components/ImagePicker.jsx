import { useEffect, useState } from 'react';

// Zone « Ajouter une image » avec aperçu. Le champ fichier reste accessible au clavier.
export default function ImagePicker({ file, onChange }) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (!file) return setUrl('');
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next); // libère la mémoire
  }, [file]);

  function pick(event) {
    const picked = event.target.files[0];
    event.target.value = ''; // permet de reprendre le même fichier après l'avoir retiré
    if (picked) onChange(picked);
  }

  return (
    <div className="image-picker">
      <label className="image-drop">
        <input type="file" accept="image/*" className="visually-hidden" onChange={pick} />
        {file && url ? (
          <img src={url} alt="Aperçu de l’image choisie" />
        ) : (
          <>
            <span className="image-plus" aria-hidden="true">+</span>
            <span>Ajouter une image</span>
            <span className="image-hint">facultatif</span>
          </>
        )}
      </label>
      {file && <button type="button" className="red" onClick={() => onChange(null)}>Retirer l’image</button>}
    </div>
  );
}
