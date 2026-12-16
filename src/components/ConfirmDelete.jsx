import { Modal } from './Modal.jsx'

export function ConfirmDelete({ app, onConfirm, onCancel }) {
  return (
    <Modal title="Delete application?" onClose={onCancel}>
      <div className="confirm-content">
        <p>Remove <strong>{app.company} — {app.role}</strong> from your tracker? This cannot be undone.</p>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </Modal>
  )
}
