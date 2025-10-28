import React, { createContext, useContext, useMemo, useState } from 'react';

type ToastItem = { id: string; type: 'success' | 'error' | 'info'; message: string };

type ToastContextType = {
  push: (t: Omit<ToastItem, 'id'>) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const api = useMemo<ToastContextType>(() => ({
    push: (t) => {
      const id = Math.random().toString(36).slice(2);
      setItems((prev) => [...prev, { id, ...t }]);
      setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== id)), 3500);
    }
  }), []);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-container">
        {items.map((t) => (
          <div key={t.id} className={["toast", t.type].join(" ")}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast precisa de ToastProvider');
  return ctx;
}

