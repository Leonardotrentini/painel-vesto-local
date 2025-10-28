import React from 'react';

export function Badge({ color = 'default', children }: { color?: 'default' | 'success' | 'danger' | 'warning' | 'info'; children: React.ReactNode }) {
  const styles: Record<string, React.CSSProperties> = {
    default: { background: '#1f2732', color: '#cbd5e1', border: '1px solid var(--border)' },
    success: { background: '#0d1f14', color: '#86efac', border: '1px solid #134e1c' },
    danger: { background: '#2a0f0f', color: '#fda4af', border: '1px solid #4d1212' },
    warning: { background: '#2a1b06', color: '#fde68a', border: '1px solid #6b4005' },
    info: { background: '#0b1e2c', color: '#93c5fd', border: '1px solid #123a57' },
  };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '2px 8px', borderRadius: 999, fontSize: 12, ...styles[color] }}>{children}</span>
  );
}

