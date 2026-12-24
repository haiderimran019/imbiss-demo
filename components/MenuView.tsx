"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MENU, MENU_NOTE } from "@/data/menu";
import { searchMenu, searchWords } from "@/lib/search";
import { MenuItemCard } from "./MenuItemCard";
import { useStore } from "./StoreProvider";

export function MenuView() {
  const { hydrated, branch, setPickerOpen } = useStore();
  const [query, setQuery] = useState("");
  const shown = useMemo(() => searchMenu(MENU, query), [query]);
  const searching = searchWords(query).length > 0;
  const found = shown.reduce((n, c) => n + c.items.length, 0);
  const [inView, setActive] = useState(MENU[0].id);
  const active = shown.some((c) => c.id === inView) ? inView : shown[0]?.id;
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
    shown.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [shown]);

  // Keep the active tab visible in the scrolling tab bar.
  useEffect(() => {
    const tab = tabsRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    tab?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <>
      <div className="sticky z-30 border-b border-ink/10 bg-cream/95 backdrop-blur" style={{ top: "var(--chrome-h, 92px)" }}>
        <nav ref={tabsRef} aria-label="Menu categories" className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3">
          {shown.map((c) => (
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

        <div className="mb-5">
          <label htmlFor="menu-search" className="text-sm font-semibold">
            Search the menu
          </label>
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try wings, mushroom or spicy"
            autoComplete="off"
            maxLength={60}
            className="mt-1 block w-full max-w-md rounded-full border-2 border-ink/15 bg-white px-5 py-2.5 text-base text-ink placeholder:text-ink/60 focus:border-ink focus:outline-none"
          />
          <p className="mt-2 min-h-5 text-sm text-ink/75" aria-live="polite">
            {searching && (found > 0 ? `${found} ${found === 1 ? "item" : "items"} found` : "Nothing on the menu matches that. Try another word.")}
          </p>
        </div>

        {shown.map((c) => (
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
