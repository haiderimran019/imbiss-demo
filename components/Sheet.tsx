"use client";

import { useEffect, useId, useRef } from "react";

// Open sheets, oldest first. The branch picker can open on top of the cart.
const openSheets: string[] = [];

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

/**
 * Slide-up sheet on phones, slide-in panel from the right on desktop.
 * Closes on Escape (top sheet first) and backdrop click; locks page scroll
 * while any sheet is open.
 */
export function Sheet({ open, onClose, title, children, footer }: SheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    openSheets.push(titleId);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openSheets.at(-1) === titleId) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      openSheets.splice(openSheets.indexOf(titleId), 1);
      if (openSheets.length === 0) document.body.style.overflow = "";
      returnFocusRef.current?.focus?.();
    };
  }, [open, onClose, titleId]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={`absolute inset-0 bg-ink/60 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-3xl bg-cream text-ink outline-none transition-transform duration-300 ease-out
          md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[440px] md:rounded-none md:rounded-l-3xl
          ${open ? "translate-y-0 shadow-2xl md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full"}`}
      >
        <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-ink/20 md:hidden" aria-hidden />
        <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-3 md:pt-6">
          <h2 id={titleId} className="font-display text-2xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-xl hover:bg-ink/10"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>
        {footer && <div className="border-t border-ink/10 px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}
