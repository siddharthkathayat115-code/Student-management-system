import Modal from "./Modal";

export default function ConfirmDialog({ title, message, confirmText = "Delete", busy, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="confirm-text">{message}</p>
      <div className="modal-actions">
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={busy}>
          {busy ? "Please wait..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}
