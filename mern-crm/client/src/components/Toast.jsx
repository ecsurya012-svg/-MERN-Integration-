import { useEffect } from 'react';

// A short confirmation message that disappears by itself.
export default function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [message, onDone]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-4">
      {message && (
        <p className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg">
          {message.text}
        </p>
      )}
    </div>
  );
}
