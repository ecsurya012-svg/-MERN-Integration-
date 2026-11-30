const styles = {
  error: 'border-danger/30 bg-danger/5 text-danger',
  info: 'border-brand/30 bg-brand/5 text-brand-dark',
};

export default function Alert({ type = 'error', children }) {
  if (!children) return null;

  return (
    <div role="alert" className={`mb-3 rounded-lg border px-4 py-3 text-sm font-medium ${styles[type]}`}>
      {children}
    </div>
  );
}
