import StatusBadge from './StatusBadge.jsx';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function RowActions({ customer, onEdit, onDelete }) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        className="btn btn-secondary px-3 py-1.5"
        onClick={() => onEdit(customer)}
        aria-label={`Edit ${customer.name}`}
      >
        Edit
      </button>
      <button
        type="button"
        className="btn btn-secondary px-3 py-1.5 text-danger"
        onClick={() => onDelete(customer)}
        aria-label={`Delete ${customer.name}`}
      >
        Delete
      </button>
    </div>
  );
}

function NameBlock({ customer }) {
  return (
    <div className="min-w-0">
      <p className="font-semibold break-words">{customer.name}</p>
      {customer.company && <p className="text-sm break-words text-muted">{customer.company}</p>}
      {customer.notes && (
        <p className="mt-1 line-clamp-2 text-sm break-words text-muted italic" title={customer.notes}>
          {customer.notes}
        </p>
      )}
    </div>
  );
}

function ContactBlock({ customer }) {
  return (
    <div className="min-w-0 text-sm">
      <a href={`mailto:${customer.email}`} className="block break-all hover:underline">
        {customer.email}
      </a>
      <a href={`tel:${customer.phone}`} className="block text-muted hover:underline">
        {customer.phone}
      </a>
    </div>
  );
}

// A table on wide screens, stacked rows on phones and tablets.
export default function CustomerList({ customers, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <table className="hidden w-full text-left lg:table">
        <thead className="border-b border-line text-sm text-muted">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">Customer</th>
            <th scope="col" className="px-5 py-3 font-medium">Contact</th>
            <th scope="col" className="px-5 py-3 font-medium">Status</th>
            <th scope="col" className="px-5 py-3 font-medium">Added</th>
            <th scope="col" className="px-5 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {customers.map((customer) => (
            <tr key={customer._id} className="align-top hover:bg-paper/60">
              <td className="max-w-xs px-5 py-4">
                <NameBlock customer={customer} />
              </td>
              <td className="px-5 py-4">
                <ContactBlock customer={customer} />
              </td>
              <td className="px-5 py-4">
                <StatusBadge status={customer.status} />
              </td>
              <td className="px-5 py-4 text-sm whitespace-nowrap text-muted">
                {formatDate(customer.createdAt)}
              </td>
              <td className="px-5 py-4">
                <div className="flex justify-end">
                  <RowActions customer={customer} onEdit={onEdit} onDelete={onDelete} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="divide-y divide-line lg:hidden">
        {customers.map((customer) => (
          <li key={customer._id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <NameBlock customer={customer} />
              <StatusBadge status={customer.status} />
            </div>
            <ContactBlock customer={customer} />
            <RowActions customer={customer} onEdit={onEdit} onDelete={onDelete} />
          </li>
        ))}
      </ul>
    </div>
  );
}
