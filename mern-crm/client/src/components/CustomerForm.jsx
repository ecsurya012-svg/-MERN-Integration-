import useForm from '../hooks/useForm.js';
import { STATUSES, customerRules } from '../utils/validation.js';
import Alert from './Alert.jsx';
import FormField from './FormField.jsx';
import Modal from './Modal.jsx';

const emptyCustomer = { name: '', email: '', phone: '', company: '', status: 'Lead', notes: '' };

// Used for both adding (customer is null) and editing an existing customer.
export default function CustomerForm({ customer, onSave, onClose }) {
  const isEditing = Boolean(customer);

  // Copy only the editable fields from the existing record.
  const initialValues = Object.fromEntries(
    Object.entries(emptyCustomer).map(([key, fallback]) => [key, customer?.[key] ?? fallback])
  );

  const { field, handleSubmit, formError, submitting } = useForm(
    initialValues,
    customerRules,
    onSave
  );

  return (
    <Modal title={isEditing ? 'Edit customer' : 'Add customer'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-1">
        <Alert>{formError}</Alert>

        <FormField label="Name" {...field('name')} />
        <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
          <FormField label="Email" type="email" {...field('email')} />
          <FormField label="Phone" type="tel" inputMode="tel" {...field('phone')} />
          <FormField label="Company" optional {...field('company')} />
          <FormField label="Status" as="select" {...field('status')}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </FormField>
        </div>
        <FormField label="Notes" as="textarea" rows={3} optional {...field('notes')} />

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add customer'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
