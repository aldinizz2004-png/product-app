import type { ReactNode } from 'react';

interface GlassPanelProps {
  title?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function GlassPanel({ title, actions, className, children }: GlassPanelProps) {
  const classes = className ? `panel glass ${className}` : 'panel glass';
  return (
    <section className={classes}>
      {title !== undefined && (
        <header className="panel-head">
          <h2 className="panel-title">{title}</h2>
          {actions}
        </header>
      )}
      <div className="panel-body">{children}</div>
    </section>
  );
}
