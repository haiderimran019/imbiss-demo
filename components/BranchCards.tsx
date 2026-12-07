"use client";

import { useRouter } from "next/navigation";
import { BRANCHES, BRAND, mapsEmbed, mapsLink } from "@/lib/config";
import { useStore } from "./StoreProvider";

export function BranchCards() {
  const { setBranchId } = useStore();
  const router = useRouter();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {BRANCHES.map((b) => (
        <article key={b.id} className="overflow-hidden rounded-3xl border border-ink/10 bg-paper text-ink shadow-sm">
          <iframe
            src={mapsEmbed(b)}
            title={`Map showing Imbiss ${b.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-44 w-full border-0 bg-teal-dark"
          />
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-dark">Branch</p>
                <h3 className="font-display text-2xl font-bold">{b.name}</h3>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-soft text-2xl" aria-hidden>
                📍
              </span>
            </div>
            <dl className="mt-3 space-y-1 text-sm text-ink/80">
              <div className="flex gap-2">
                <dt className="sr-only">Area</dt>
                <dd>{b.area}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold">Hours</dt>
                <dd>{BRAND.hours}, every day</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold">Phone</dt>
                <dd>{b.phone}</dd>
              </div>
            </dl>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={mapsLink(b)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-ink px-4 py-3 text-center font-bold hover:bg-ink/5"
                aria-label={`Directions to Imbiss ${b.name}, opens Google Maps`}
              >
                Directions
              </a>
              <button
                type="button"
                onClick={() => {
                  setBranchId(b.id);
                  router.push("/menu");
                }}
                className="rounded-full bg-ink px-4 py-3 font-bold text-cream hover:bg-teal-dark"
                aria-label={`Order from ${b.name}`}
              >
                Order here
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
