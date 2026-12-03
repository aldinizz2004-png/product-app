import { useEffect } from 'react';
import type { Notice } from '../types';

interface ToastProps {
  notice: Notice | null;
  onDismiss: () => void;
}

const VISIBLE_MS = 3500;

export function Toast({ notice, onDismiss }: ToastProps) {
  useEffect(() => {
    if (notice === null) return undefined;
    const timer = window.setTimeout(onDismiss, VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [notice, onDismiss]);

  return (
    <div className="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3" role="status" aria-live="polite">
      {notice !== null && (
        <div className="toast show glass rounded-pill align-items-center">
          <div className="toast-body d-flex align-items-center gap-2 px-4">
            <span className="toast-dot" aria-hidden="true" />
            {notice.text}
          </div>
        </div>
      )}
    </div>
  );
}
