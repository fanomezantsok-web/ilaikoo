
import Modal from './Modal.jsx';

export default function Confirm({ title, text, action, tone = 'gold', onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="confirm-text">{text}</p>
      <div className="row">
        <button type="button" onClick={onClose}>Annuler</button>
        <button type="button" className={tone} onClick={async () => { await onConfirm(); onClose(); }}>{action}</button>
      </div>
    </Modal>
  );
}
