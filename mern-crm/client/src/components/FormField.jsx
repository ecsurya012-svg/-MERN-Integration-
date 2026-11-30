import { useId } from 'react';

// A labelled input, select or textarea with its error message underneath.
export default function FormField({
  label,
  error,
  hint,
  optional = false,
  as: Control = 'input',
  action,
  children,
  ...props
}) {
  const id = useId();
  const messageId = `${id}-message`;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
          {optional && <span className="font-normal text-muted"> (optional)</span>}
        </label>
        {action}
      </div>

      <Control
        id={id}
        className="input"
        aria-invalid={Boolean(error)}
        aria-describedby={messageId}
        {...props}
      >
        {children}
      </Control>

      {/* The line is always present so the form does not jump when an error appears. */}
      <p
        id={messageId}
        aria-live="polite"
        className={`mt-1 min-h-5 text-sm ${error ? 'text-danger' : 'text-muted'}`}
      >
        {error || hint}
      </p>
    </div>
  );
}
