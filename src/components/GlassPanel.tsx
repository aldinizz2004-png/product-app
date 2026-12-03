import type { ReactNode } from 'react';

interface GlassPanelProps {
  title?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function GlassPanel({ title, actions, className, children }: GlassPanelProps) {
  const classes = className ? `card glass ${className}` : 'card glass';
  return (
    <section className={classes}>
      {title !== undefined && (
        <header className="card-header bg-transparent border-0 d-flex align-items-center justify-content-between pt-3 px-4">
          <h2 className="h6 text-body-secondary mb-0">{title}</h2>
          {actions}
        </header>
      )}
      <div className="card-body p-4">{children}</div>
    </section>
  );
}
