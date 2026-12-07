import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  emoji: string;
  className?: string;
};

/**
 * Item photo on a teal backdrop. The current photos are cut-outs taken from
 * the Imbiss menu board, so they are shown whole ("contain") rather than
 * cropped to fill. Without `src`, a branded emoji placeholder shows.
 */
export function FoodImage({ src, alt, emoji, className = "" }: Props) {
  if (src) {
    return (
      // Flat backdrop matched to the teal behind the menu-board photos, so their edges disappear.
      <div className={`relative overflow-hidden bg-[#5b7c82] ${className}`}>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`}
          alt={alt}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-contain p-3"
        />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-teal to-teal-dark ${className}`}>
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cream/10" aria-hidden />
      <div className="absolute -bottom-8 -left-4 h-28 w-28 rounded-full bg-ink/10" aria-hidden />
      {(
        <div className="absolute inset-0 grid place-items-center" role="img" aria-label={`${alt} (photo coming soon)`}>
          <span className="text-6xl drop-shadow-lg" aria-hidden>
            {emoji}
          </span>
        </div>
      )}
    </div>
  );
}
