import { useId, useLayoutEffect, useRef } from 'react';

/**
 * Built on the native <dialog>, which handles keyboard focus and the Escape key.
 * It slides in as a bottom sheet on phones and is centred on larger screens.
 */
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        // Covers browsers that close the dialog even after preventDefault.
        if (ref.current && !ref.current.open) onClose();
      }}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-full overflow-y-auto rounded-t-2xl bg-white p-5 text-ink shadow-2xl backdrop:bg-ink/60 sm:m-auto sm:max-w-lg sm:rounded-2xl sm:p-6"
    >
      <h2 id={titleId} className="mb-4 text-2xl">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
