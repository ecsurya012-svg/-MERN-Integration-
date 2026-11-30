import { useState } from 'react';
import { getErrorMessage } from '../api/api.js';
import Alert from './Alert.jsx';
import Modal from './Modal.jsx';

export default function ConfirmDelete({ customer, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      await onConfirm(customer);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setDeleting(false);
    }
  };

  return (
    <Modal title="Delete customer?" onClose={onClose}>
      <div className="space-y-4">
        <Alert>{error}</Alert>
        <p className="text-muted">
          <strong className="text-ink">{customer.name}</strong> will be removed permanently. This
          cannot be undone.
        </p>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete customer'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
