"use client";

import { useEffect, useRef, useState } from "react";
import { MENU, MENU_NOTE } from "@/data/menu";
import { MenuItemCard } from "./MenuItemCard";
import { useStore } from "./StoreProvider";

export function MenuView() {
  const { hydrated, branch, setPickerOpen } = useStore();
  const [active, setActive] = useState(MENU[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Ask for a branch before ordering.
  useEffect(() => {
    if (hydrated && !branch) setPickerOpen(true);
  }, [hydrated, branch, setPickerOpen]);

  // Highlight the tab for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    MENU.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keep the active tab visible in the scrolling tab bar.
  useEffect(() => {
    const tab = tabsRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    tab?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <>
      <div className="sticky z-30 border-b border-ink/10 bg-cream/95 backdrop-blur" style={{ top: "var(--chrome-h, 92px)" }}>
        <nav ref={tabsRef} aria-label="Menu categories" className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3">
          {MENU.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              data-tab={c.id}
              aria-current={active === c.id ? "true" : undefined}
              onClick={() => setActive(c.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
                active === c.id ? "bg-teal-dark text-cream shadow" : "border border-ink/10 bg-paper text-ink hover:border-teal-dark/50"
              }`}
            >
              {c.name}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-32 pt-6">
        <p className="mb-6 text-sm text-ink/75">
          {branch ? (
            <>
              Ordering from <strong className="text-ink">{branch.name}</strong> ·{" "}
              <button type="button" className="font-semibold underline" onClick={() => setPickerOpen(true)}>
                change
              </button>
            </>
          ) : (
            <button type="button" className="font-semibold underline" onClick={() => setPickerOpen(true)}>
              Pick a branch to start ordering
            </button>
          )}
          <span className="block text-xs text-ink/60">{MENU_NOTE}</span>
        </p>

        {MENU.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="menu-section mb-12">
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 id={`${c.id}-title`} className="font-display text-3xl font-bold text-ink">
                {c.name}
              </h2>
              {c.note && <span className="rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-dark">{c.note}</span>}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
