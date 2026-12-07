"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BRANCHES, type Branch } from "@/lib/config";
import type { MenuItem, MenuOption } from "@/data/menu";
import { storageGet, storageSet } from "@/lib/utils";

export type CartLine = {
  key: string;
  itemId: string;
  name: string;
  option?: string;
  unitPrice: number;
  qty: number;
};

type Store = {
  hydrated: boolean;
  branch: Branch | null;
  setBranchId: (id: string) => void;
  lines: CartLine[];
  count: number;
  subtotal: number;
  bump: number;
  add: (item: MenuItem, option: MenuOption) => void;
  setQty: (key: string, qty: number) => void;
  qtyOf: (key: string) => number;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  pickerOpen: boolean;
  setPickerOpen: (open: boolean) => void;
};

const StoreContext = createContext<Store | null>(null);

const CART_KEY = "imbiss-demo:cart";
const BRANCH_KEY = "imbiss-demo:branch";

export function lineKey(itemId: string, optionLabel: string) {
  return `${itemId}::${optionLabel}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [branchId, setBranchIdState] = useState<string | null>(null);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [bump, setBump] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  // Load saved cart + branch after mount (localStorage is browser-only).
  useEffect(() => {
    const savedLines = storageGet<CartLine[]>(CART_KEY, []);
    setLines(Array.isArray(savedLines) ? savedLines : []);
    setBranchIdState(storageGet<string | null>(BRANCH_KEY, null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) storageSet(CART_KEY, lines);
  }, [lines, hydrated]);

  const setBranchId = useCallback((id: string) => {
    setBranchIdState(id);
    storageSet(BRANCH_KEY, id);
  }, []);

  const add = useCallback((item: MenuItem, option: MenuOption) => {
    const key = lineKey(item.id, option.label);
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [
        ...prev,
        {
          key,
          itemId: item.id,
          name: item.name,
          option: item.options.length > 1 ? option.label : undefined,
          unitPrice: option.price,
          qty: 1,
        },
      ];
    });
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const qtyOf = useCallback((key: string) => lines.find((l) => l.key === key)?.qty ?? 0, [lines]);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<Store>(() => {
    const branch = BRANCHES.find((b) => b.id === branchId) ?? null;
    return {
      hydrated,
      branch,
      setBranchId,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.unitPrice, 0),
      bump,
      add,
      setQty,
      qtyOf,
      clear,
      cartOpen,
      setCartOpen,
      pickerOpen,
      setPickerOpen,
    };
  }, [hydrated, branchId, setBranchId, lines, bump, add, setQty, qtyOf, clear, cartOpen, pickerOpen]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
