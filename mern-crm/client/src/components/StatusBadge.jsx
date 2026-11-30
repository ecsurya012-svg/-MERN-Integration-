const styles = {
  Lead: 'bg-lead/15 text-[#7a5500]',
  Active: 'bg-active/12 text-[#0a6b52]',
  Inactive: 'bg-inactive/20 text-[#465066]',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-sm font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}
