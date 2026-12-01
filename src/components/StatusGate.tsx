import type { ReactNode } from 'react';
import type { LoadStatus } from '../types';

interface StatusGateProps {
  status: LoadStatus;
  error: string;
  onRetry: () => void;
  children: ReactNode;
}

export function StatusGate({ status, error, onRetry, children }: StatusGateProps) {
  if (status === 'loading') {
    return (
      <div className="state-box glass" role="status">
        <span className="spinner" aria-hidden="true" />
        Loading products
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="state-box state-error glass" role="alert">
        <p className="state-text">{error}</p>
        <button type="button" className="btn btn-soft" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
