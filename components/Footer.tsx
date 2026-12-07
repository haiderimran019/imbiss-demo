import Link from "next/link";
import { BRAND, DEMO_AUTHOR, INSTAGRAM } from "@/lib/config";
import { InstagramIcon } from "./InstagramIcon";

export function Footer() {
  return (
    <footer className="border-t border-ink/20 bg-teal-dark text-cream">
      <div className="mx-auto max-w-6xl px-4 py-8 pb-28 md:pb-8">
        <p className="font-display text-2xl font-bold">{BRAND.logoText}</p>
        <p className="text-sm text-cream/80">{BRAND.tagline}</p>
        <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold" aria-label="Footer">
          <Link href="/menu" className="hover:underline">Menu</Link>
          <Link href="/club" className="hover:underline">Imbiss Club</Link>
          <Link href="/owner" className="hover:underline">Owner view (demo)</Link>
          <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
            <InstagramIcon className="h-4 w-4" /> {INSTAGRAM.handle}
          </a>
        </nav>
        <p className="mt-6 text-xs text-cream/70">
          Unofficial concept demo by {DEMO_AUTHOR}. Not affiliated with or endorsed by Imbiss. No real orders or payments are taken.
        </p>
      </div>
    </footer>
  );
}
