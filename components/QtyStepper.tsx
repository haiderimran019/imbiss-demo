"use client";

type Props = {
  qty: number;
  onChange: (qty: number) => void;
  label: string; // used for screen readers, e.g. "Classic Beef (Single)"
  size?: "sm" | "md";
};

export function QtyStepper({ qty, onChange, label, size = "md" }: Props) {
  const btn = size === "sm" ? "h-8 w-8 text-lg" : "h-10 w-10 text-xl";
  return (
    <div className="inline-flex items-center rounded-full bg-ink text-cream" role="group" aria-label={`Quantity for ${label}`}>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full font-bold hover:bg-white/10`}
        onClick={() => onChange(qty - 1)}
        aria-label={qty === 1 ? `Remove ${label}` : `Decrease ${label}`}
      >
        −
      </button>
      <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full font-bold hover:bg-white/10`}
        onClick={() => onChange(qty + 1)}
        aria-label={`Increase ${label}`}
      >
        +
      </button>
    </div>
  );
}
