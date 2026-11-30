import { useCallback, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import PipelineBar from '../components/PipelineBar.jsx';
import CustomerList from '../components/CustomerList.jsx';
import CustomerForm from '../components/CustomerForm.jsx';
import ConfirmDelete from '../components/ConfirmDelete.jsx';
import Alert from '../components/Alert.jsx';
import Spinner from '../components/Spinner.jsx';
import Toast from '../components/Toast.jsx';
import useCustomers from '../hooks/useCustomers.js';

const matches = (customer, query) =>
  [customer.name, customer.email, customer.phone, customer.company]
    .join(' ')
    .toLowerCase()
    .includes(query.trim().toLowerCase());

export default function Userdata() {
  const {
    customers,
    loading,
    loadError,
    loadCustomers,
    addCustomer,
    updateCustomer,
    removeCustomer,
  } = useCustomers();

  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  // null = form closed, { customer: null } = adding, { customer } = editing
  const [form, setForm] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const clearToast = useCallback(() => setToast(null), []);

  const visible = customers.filter(
    (customer) => (status === 'All' || customer.status === status) && matches(customer, query)
  );
  const isFiltered = status !== 'All' || query.trim() !== '';

  const clearFilters = () => {
    setQuery('');
    setStatus('All');
  };

  const openAddForm = () => setForm({ customer: null });

  const handleSave = async (values) => {
    if (form.customer) {
      await updateCustomer(form.customer._id, values);
      setToast({ text: 'Changes saved' });
    } else {
      await addCustomer(values);
      clearFilters(); // make sure the new customer is visible
      setToast({ text: 'Customer added' });
    }
    setForm(null);
  };

  const handleDelete = async (customer) => {
    await removeCustomer(customer._id);
    setToDelete(null);
    setToast({ text: 'Customer deleted' });
  };

  const renderContent = () => {
    if (loading) return <Spinner label="Loading customers" />;

    if (loadError) {
      return (
        <div className="space-y-4">
          <Alert>{loadError}</Alert>
          <button type="button" className="btn btn-primary" onClick={loadCustomers}>
            Try again
          </button>
        </div>
      );
    }

    if (customers.length === 0) {
      return (
        <div className="rounded-xl border-2 border-dashed border-line px-6 py-16 text-center">
          <h2 className="text-xl">No customers yet</h2>
          <p className="mt-2 mb-6 text-muted">Add your first customer to start tracking them.</p>
          <button type="button" className="btn btn-primary" onClick={openAddForm}>
            Add customer
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <PipelineBar customers={customers} selected={status} onSelect={setStatus} />

        <input
          type="search"
          className="input"
          placeholder="Search name, email, phone or company"
          aria-label="Search customers"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="flex items-center justify-between gap-3 text-sm text-muted">
          <p aria-live="polite">
            Showing {visible.length} of {customers.length}
          </p>
          {isFiltered && (
            <button type="button" className="text-link cursor-pointer" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>

        {visible.length > 0 ? (
          <CustomerList
            customers={visible}
            onEdit={(customer) => setForm({ customer })}
            onDelete={setToDelete}
          />
        ) : (
          <p className="rounded-xl border border-line bg-white px-6 py-12 text-center text-muted">
            No customers match. Try another search or clear the filters.
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-6 pb-24 sm:px-6 sm:py-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-3xl sm:text-4xl">Customers</h1>
          {!loading && !loadError && customers.length > 0 && (
            <button type="button" className="btn btn-primary" onClick={openAddForm}>
              Add customer
            </button>
          )}
        </div>
        {renderContent()}
      </main>

      {form && (
        <CustomerForm customer={form.customer} onSave={handleSave} onClose={() => setForm(null)} />
      )}
      {toDelete && (
        <ConfirmDelete customer={toDelete} onConfirm={handleDelete} onClose={() => setToDelete(null)} />
      )}
      <Toast message={toast} onDone={clearToast} />
    </>
  );
}
