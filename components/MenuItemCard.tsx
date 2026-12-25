"use client";

import { useState } from "react";
import type { MenuItem } from "@/data/menu";
import { lineKey } from "@/lib/cart";
import { formatRs } from "@/lib/utils";
import { FoodImage } from "./FoodImage";
import { QtyStepper } from "./QtyStepper";
import { useStore } from "./StoreProvider";

const tagStyle = (tag: string) =>
  tag === "Spicy" ? "bg-chipotle text-paper" : tag === "New" ? "bg-ink text-cheese" : "bg-cheese text-ink";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { add, setQty, qtyOf } = useStore();
  const [optionIndex, setOptionIndex] = useState(0);
  const option = item.options[optionIndex];
  const key = lineKey(item.id, option.label);
  const qty = qtyOf(key);
  const hasChoice = item.options.length > 1;
  const label = hasChoice ? `${item.name} (${option.label})` : item.name;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative">
        <FoodImage src={item.image} alt={item.name} emoji={item.emoji} className="aspect-[4/3] w-full" />
        {item.tag && (
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${tagStyle(item.tag)}`}>{item.tag}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-xl font-bold leading-tight">{item.name}</h3>
        <p className="mt-1 flex-1 text-sm leading-snug text-ink/70">{item.description}</p>

        {hasChoice && (
          <div className="mt-3 flex gap-2" role="radiogroup" aria-label={`Size for ${item.name}`}>
            {item.options.map((o, i) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={i === optionIndex}
                onClick={() => setOptionIndex(i)}
                className={`flex-1 rounded-full border-2 px-3 py-1.5 text-sm font-semibold transition ${
                  i === optionIndex ? "border-teal-dark bg-teal-dark text-cream" : "border-ink/15 text-ink hover:border-teal-dark/60"
                }`}
              >
                {o.label} · {o.price}
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-display text-xl font-bold text-chipotle">{formatRs(option.price)}</span>
          {qty > 0 ? (
            <QtyStepper qty={qty} onChange={(q) => setQty(key, q)} label={label} />
          ) : (
            <button
              type="button"
              onClick={() => add(item, option)}
              className="rounded-full bg-ink px-6 py-2.5 font-bold text-cream transition active:scale-95 hover:bg-teal-dark"
              aria-label={`Add ${label} to cart`}
            >
              Add +
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
