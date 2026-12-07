"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BRAND, INSTAGRAM } from "@/lib/config";
import { DemoBanner } from "./DemoBanner";
import { InstagramIcon } from "./InstagramIcon";
import { useStore } from "./StoreProvider";

export function Header() {
  const { branch, hydrated, count, bump, setCartOpen, setPickerOpen } = useStore();
  const ref = useRef<HTMLDivElement>(null);

  // Publish the header height so sticky menu tabs can sit right under it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--chrome-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="sticky top-0 z-50">
      <DemoBanner />
      <header className="border-b border-ink/20 bg-teal-dark/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
          <Link href="/" className="font-display text-2xl font-bold tracking-tight text-cream" aria-label={`${BRAND.name} home`}>
            {BRAND.logoText}
          </Link>

          <nav className="ml-4 hidden items-center gap-5 text-sm font-semibold text-cream md:flex" aria-label="Main">
            <Link href="/menu" className="hover:underline">Menu</Link>
            <Link href="/club" className="hover:underline">Imbiss Club</Link>
          </nav>

          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="ml-auto flex min-w-0 items-center gap-1.5 rounded-full bg-cream/10 px-3 py-2 text-sm font-semibold text-cream hover:bg-cream/20"
            aria-label={branch ? `Branch: ${branch.name}. Change branch` : "Choose a branch"}
          >
            <span aria-hidden>📍</span>
            <span className="truncate">{hydrated && branch ? branch.name : "Pick branch"}</span>
            <span aria-hidden className="text-xs opacity-70">▾</span>
          </button>

          <a
            href={INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
            aria-label={`Imbiss on Instagram (${INSTAGRAM.handle}), opens in a new tab`}
          >
            <InstagramIcon />
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-ink hover:bg-white"
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <span aria-hidden className="text-lg">🛍️</span>
            {count > 0 && (
              <span
                key={bump}
                className="animate-bump absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-cheese px-1 text-[11px] font-bold text-ink ring-2 ring-teal-dark"
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </header>
    </div>
  );
}
