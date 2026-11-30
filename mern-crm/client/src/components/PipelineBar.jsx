import { STATUSES } from '../utils/validation.js';

const colors = { Lead: 'bg-lead', Active: 'bg-active', Inactive: 'bg-inactive' };

/**
 * Shows how many customers are in each status. Each part's width grows with
 * its count, and clicking a part filters the list.
 */
export default function PipelineBar({ customers, selected, onSelect }) {
  return (
    <div
      className="flex gap-1 rounded-xl border border-line bg-white p-1.5"
      role="group"
      aria-label="Filter by status"
    >
      {STATUSES.map((status) => {
        const count = customers.filter((customer) => customer.status === status).length;
        const isSelected = selected === status;
        const isDimmed = selected !== 'All' && !isSelected;

        return (
          <button
            key={status}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(isSelected ? 'All' : status)}
            style={{ flexGrow: customers.length ? count : 1 }}
            className={`min-w-0 basis-20 cursor-pointer rounded-lg p-2.5 text-left transition sm:basis-32 sm:p-3.5 ${
              isSelected ? 'bg-paper ring-2 ring-ink ring-inset' : 'hover:bg-paper'
            } ${isDimmed ? 'opacity-55' : ''}`}
          >
            <span className="block font-display text-3xl leading-none font-bold">{count}</span>
            <span className="mt-1 block truncate text-sm font-medium text-muted">{status}</span>
            <span className={`mt-3 block h-2.5 rounded-full ${colors[status]}`} />
          </button>
        );
      })}
    </div>
  );
}
