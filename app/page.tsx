import Link from "next/link";
import { BranchCards } from "@/components/BranchCards";
import { InstagramIcon } from "@/components/InstagramIcon";
import { Reviews } from "@/components/Reviews";
import { BRAND, INSTAGRAM } from "@/lib/config";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-teal">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cream/10" aria-hidden />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-ink/10" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 text-center md:pb-20 md:pt-20">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-ink/80 px-4 py-1.5 text-sm font-semibold text-cream">
            <span aria-hidden>🕛</span> Open daily {BRAND.hours}
          </p>
          <h1 className="mt-5 font-display text-[5.5rem] font-bold leading-none tracking-tight text-cream drop-shadow-[0_4px_0_rgba(15,26,28,0.35)] sm:text-[8rem] md:text-[10rem]">
            {BRAND.logoText}
          </h1>
          <p className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-cream md:text-3xl">{BRAND.tagline}</p>
          <p className="mx-auto mt-4 inline-block -rotate-2 rounded-xl bg-cheese px-4 py-2 font-display text-lg font-bold text-ink">
            {BRAND.funLine}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/menu"
              className="w-full max-w-xs rounded-full bg-ink px-8 py-4 text-lg font-bold text-cream shadow-xl transition hover:-translate-y-0.5 hover:bg-teal-dark sm:w-auto"
            >
              Order Now →
            </Link>
            <Link href="/club" className="w-full max-w-xs rounded-full bg-cream px-8 py-4 text-lg font-bold text-ink transition hover:bg-white sm:w-auto">
              Imbiss Club
            </Link>
          </div>
          <a
            href={INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full px-3 py-2 font-semibold text-cream underline-offset-4 hover:underline"
          >
            <InstagramIcon /> Follow {INSTAGRAM.handle}
          </a>
          <div className="mt-8 flex justify-center gap-3 text-5xl md:text-6xl" aria-hidden>
            <span className="-rotate-12">🍔</span>
            <span className="translate-y-2">🍟</span>
            <span className="rotate-12">🥤</span>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="branches-title">
        <p className="text-sm font-bold uppercase tracking-wider text-chipotle">Find us</p>
        <h2 id="branches-title" className="font-display text-3xl font-bold">Two spots in Lahore</h2>
        <p className="mb-6 mt-1 text-ink/70">Pick your nearest branch and order for pickup or delivery.</p>
        <BranchCards />
      </section>

      <Reviews />

      {/* How it works */}
      <section className="bg-ink py-12 text-cream" aria-labelledby="how-title">
        <div className="mx-auto max-w-6xl px-4">
        <h2 id="how-title" className="font-display text-3xl font-bold">How ordering works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { emoji: "📍", title: "Pick a branch", text: "Faisal Town or Johar Town." },
            { emoji: "🍔", title: "Build your order", text: "Burgers, wings, fries, the lot." },
            { emoji: "💬", title: "Send on WhatsApp", text: "Your order arrives as a neat message." },
          ].map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-cream/10 bg-teal-dark/60 p-5">
              <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-cheese font-display text-lg font-bold text-ink">{i + 1}</span><span className="text-3xl" aria-hidden>{s.emoji}</span></span>
              <p className="mt-2 font-display text-xl font-bold">
                {s.title}
              </p>
              <p className="text-sm text-cream/85">{s.text}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      {/* Club teaser */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Link href="/club" className="flex items-center gap-4 rounded-3xl bg-cheese p-5 text-ink transition hover:-translate-y-0.5">
          <span className="text-5xl" aria-hidden>🎁</span>
          <span>
            <span className="block font-display text-2xl font-bold">Join Imbiss Club</span>
            <span className="block text-sm">Collect a stamp every visit. Your 6th burger is free.</span>
          </span>
          <span className="ml-auto text-2xl" aria-hidden>→</span>
        </Link>
      </section>
    </>
  );
}
