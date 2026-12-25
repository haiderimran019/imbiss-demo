import { RATINGS, REVIEWS } from "@/data/reviews";
import { BRANCHES, mapsLink } from "@/lib/config";
import { FoodImage } from "./FoodImage";

function Stars({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span role="img" className={`tracking-tight text-cheese ${className}`} aria-label={`${n} out of 5 stars`}>
      {"★".repeat(Math.round(n))}
      <span className="text-ink/20">{"★".repeat(5 - Math.round(n))}</span>
    </span>
  );
}

export function Reviews() {
  return (
    <section className="py-12" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-bold uppercase tracking-wider text-chipotle">Reviews</p>
        <h2 id="reviews-title" className="font-display text-3xl font-bold">
          Lahore says it best
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {RATINGS.map((r) => {
            const branch = BRANCHES.find((b) => b.name === r.branch);
            return (
              <a
                key={r.branch}
                href={branch ? mapsLink(branch) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl bg-teal-deep p-4 text-cream transition hover:-translate-y-0.5"
                aria-label={`${r.branch}: rated ${r.rating} from ${r.count} Google reviews. Opens Google Maps`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-cream/80">{r.branch}</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold">{r.rating.toFixed(1)}</span>
                  <span className="text-cheese" aria-hidden>★</span>
                </p>
                <p className="text-sm text-cream/85">{r.count} Google reviews</p>
              </a>
            );
          })}
        </div>
      </div>

      <ul className="no-scrollbar mx-auto mt-5 flex max-w-6xl scroll-px-4 snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
        {REVIEWS.map((r) => (
          <li
            key={r.name + r.when}
            className="flex w-[82%] max-w-sm shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-sm sm:w-80"
          >
            {r.image && <FoodImage src={r.image} alt={r.imageAlt ?? ""} emoji="🍔" className="aspect-[16/9] w-full" />}
            <figure className="flex flex-1 flex-col p-5">
              <Stars n={r.stars} className="text-lg" />
              <blockquote className="mt-2 flex-1 text-[15px] leading-snug text-ink/85">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-soft font-bold text-teal-dark" aria-hidden>
                  {r.name[0]}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold">{r.name}</span>
                  <span className="text-ink/60">
                    {r.badge ? `${r.badge} · ` : ""}
                    {r.when} on Google
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-2 max-w-6xl px-4 text-xs text-ink/60">Swipe for more · Real Google reviews, trimmed for length (cuts marked …). Photos are Imbiss menu photos.</p>
    </section>
  );
}
