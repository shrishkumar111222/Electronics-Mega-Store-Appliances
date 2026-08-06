'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type CompareItem = { id: string; name: string; brand: string; emoji: string };

type Ctx = {
  items: CompareItem[];
  toggle: (item: CompareItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  full: boolean;
};

const CompareContext = createContext<Ctx | null>(null);

const MAX = 4;

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CompareItem[]>([]);

  const toggle = useCallback((item: CompareItem) => {
    setItems((prev) => {
      if (prev.some((p) => p.id === item.id)) return prev.filter((p) => p.id !== item.id);
      if (prev.length >= MAX) return prev;
      return [...prev, item];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Ctx>(
    () => ({
      items,
      toggle,
      remove,
      clear,
      has: (id: string) => items.some((p) => p.id === id),
      full: items.length >= MAX,
    }),
    [items, toggle, remove, clear],
  );

  return (
    <CompareContext.Provider value={value}>
      {children}
      <CompareTray />
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used inside CompareProvider');
  return ctx;
}

function CompareTray() {
  const ctx = useContext(CompareContext);
  if (!ctx || ctx.items.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 120, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 26 }}
        className="fixed inset-x-0 bottom-[4.5rem] z-[60] px-3 lg:bottom-6 lg:left-6 lg:right-auto lg:px-0"
        role="region"
        aria-label="Product comparison tray"
      >
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-glow backdrop-blur lg:mx-0">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Compare ({ctx.items.length}/{MAX})
          </span>
          <ul className="flex flex-1 flex-wrap items-center gap-2">
            {ctx.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-navy"
              >
                <span aria-hidden="true">{item.emoji}</span>
                <span className="max-w-[9rem] truncate">{item.name}</span>
                <button
                  type="button"
                  onClick={() => ctx.remove(item.id)}
                  className="text-slate-400 transition hover:text-red-500"
                  aria-label={`Remove ${item.name} from comparison`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button type="button" onClick={ctx.clear} className="text-xs font-semibold text-slate-500 hover:text-navy">
              Clear
            </button>
            <a href="#compare" className="btn-primary !px-4 !py-2 !text-xs">
              Compare Now
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
