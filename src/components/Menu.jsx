import { useEffect, useRef, useState } from 'react';

// Menu ⋮ : se ferme au clic à côté, avec Échap, ou quand le clavier en sort.
export default function Menu({ label, items, className = '' }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current.focus();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  function onBlur(event) {
    // relatedTarget est vide au clic sur Safari : on ne ferme que si le focus va ailleurs.
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <div className={`menu ${className}`} onBlur={onBlur}>
      <button ref={button} type="button" className="menu-btn" aria-label={label} aria-expanded={open}
        onClick={() => setOpen(!open)}>⋮</button>
      {open && (
        <>
          <button type="button" className="menu-backdrop" aria-label="Fermer" tabIndex={-1} onClick={() => setOpen(false)} />
          <div className="menu-list">
            {items.map((item) => (
              <button type="button" key={item.label} className={item.tone}
                onClick={() => { setOpen(false); item.onClick(); }}>{item.label}</button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
