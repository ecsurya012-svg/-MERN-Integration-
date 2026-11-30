export default function Spinner({ label = 'Loading' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-muted">
      <span className="size-8 animate-spin rounded-full border-3 border-line border-t-brand motion-reduce:animate-none" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
