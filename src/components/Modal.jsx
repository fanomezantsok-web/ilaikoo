import { useEffect, useRef } from 'react';

export default function Modal({ title, onClose, className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className={className}
      onCancel={(e) => {
        // Ignore l'annulation venue d'une fenêtre imbriquée ou d'un choix de fichier.
        if (e.target !== ref.current) return;
        e.preventDefault();
        onClose();
      }}
    >
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}