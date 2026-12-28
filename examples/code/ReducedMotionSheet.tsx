import { useEffect, useId, useRef, useSyncExternalStore, type ReactNode } from 'react';
import './sheet.css';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
}

export type ReducedMotionSheetProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
};

/**
 * Native <dialog> modal sheet. showModal() provides the focus trap, inert
 * background, top-layer stacking, and focus restoration on close.
 * Pair with safe first focus in content (e.g., Cancel before a destructive action).
 */
export function ReducedMotionSheet({ open, title, children, onClose }: ReducedMotionSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      onCancel={(event) => {
        // Escape: let the owner decide what closing means (e.g. preserve unsaved work).
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Native <dialog> reports the backdrop as a click on the dialog element itself.
        if (event.target === dialogRef.current) onClose();
      }}
      className="sheet-dialog m-auto w-[min(32rem,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-0 text-foreground shadow-xl"
    >
      <div className="sheet-panel p-5">
        <header className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-sm font-medium hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
          >
            Close
          </button>
        </header>
        <div className="mt-4 space-y-4">{children}</div>
      </div>
    </dialog>
  );
}
