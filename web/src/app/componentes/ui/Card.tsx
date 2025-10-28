import React from 'react';

export function Card({ title, children, footer }: { title?: string; children?: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <section style={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 12, padding: 16 }}>
      {title && <div style={{ marginBottom: 8, color: 'var(--muted)', fontSize: 13, fontWeight: 600 }}>{title}</div>}
      <div>{children}</div>
      {footer && <div style={{ borderTop: '1px solid var(--border)', marginTop: 12, paddingTop: 12 }}>{footer}</div>}
    </section>
  );
}

