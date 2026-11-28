"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type CartLine = { handle: string; qty: number };
type CartCtx = {
  lines: CartLine[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (handle: string) => void;
  update: (handle: string, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "dugpress-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      open,
      setOpen,
      add: (handle) => {
        setLines((prev) => {
          const found = prev.find((l) => l.handle === handle);
          return found
            ? prev.map((l) => (l.handle === handle ? { ...l, qty: l.qty + 1 } : l))
            : [...prev, { handle, qty: 1 }];
        });
        setOpen(true);
      },
      update: (handle, qty) =>
        setLines((prev) =>
          qty <= 0 ? prev.filter((l) => l.handle !== handle) : prev.map((l) => (l.handle === handle ? { ...l, qty } : l)),
        ),
      clear: () => setLines([]),
    }),
    [lines, open],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart harus di dalam CartProvider");
  return c;
}
