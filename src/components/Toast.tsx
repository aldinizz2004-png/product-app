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
    <div className="toast-region" role="status" aria-live="polite">
      {notice !== null && (
        <div className="toast glass">
          <span className="toast-dot" aria-hidden="true" />
          {notice.text}
        </div>
      )}
    </div>
  );
}
