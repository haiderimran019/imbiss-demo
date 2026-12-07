"use client";

import { useCallback } from "react";
import { BRANCHES, BRAND } from "@/lib/config";
import { Sheet } from "./Sheet";
import { useStore } from "./StoreProvider";

export function BranchPicker() {
  const { branch, setBranchId, pickerOpen, setPickerOpen } = useStore();
  const close = useCallback(() => setPickerOpen(false), [setPickerOpen]);

  return (
    <Sheet open={pickerOpen} onClose={close} title="Pick your branch">
      <p className="mb-4 text-sm text-ink/70">Your order goes to this branch. You can change it any time from the top bar.</p>
      <ul className="space-y-3">
        {BRANCHES.map((b) => {
          const selected = branch?.id === b.id;
          return (
            <li key={b.id}>
              <button
                type="button"
                onClick={() => {
                  setBranchId(b.id);
                  close();
                }}
                aria-pressed={selected}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                  selected ? "border-ink bg-ink text-cream" : "border-ink/15 bg-white hover:border-ink/40"
                }`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-teal text-2xl" aria-hidden>
                  📍
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold">{b.name}</span>
                  <span className={`block text-sm ${selected ? "text-cream/80" : "text-ink/70"}`}>
                    {b.area} · Open {BRAND.hours}
                  </span>
                </span>
                {selected && <span className="text-sm font-semibold">Selected ✓</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}
