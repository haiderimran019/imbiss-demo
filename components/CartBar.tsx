"use client";

import { formatRs } from "@/lib/utils";
import { useStore } from "./StoreProvider";

/** Floating "View cart" bar on phones, shown once the cart has items. */
export function CartBar() {
  const { count, subtotal, bump, setCartOpen, cartOpen } = useStore();
  if (count === 0 || cartOpen) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 p-4 md:hidden">
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="animate-slide-up pointer-events-auto flex w-full items-center justify-between rounded-full bg-ink px-5 py-3.5 text-cream shadow-2xl"
      >
        <span className="flex items-center gap-2 font-semibold">
          <span key={bump} className="animate-bump grid h-7 min-w-7 place-items-center rounded-full bg-cheese px-1.5 text-sm font-bold text-ink">
            {count}
          </span>
          View cart
        </span>
        <span className="font-display text-lg font-bold">{formatRs(subtotal)}</span>
      </button>
    </div>
  );
}
