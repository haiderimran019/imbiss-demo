import type { MenuCategory, MenuItem, MenuOption } from "@/data/menu";

export type CartLine = {
  key: string;
  itemId: string;
  name: string;
  option?: string;
  unitPrice: number;
  qty: number;
};

export function lineKey(itemId: string, optionLabel: string) {
  return `${itemId}::${optionLabel}`;
}

export function toLine(item: MenuItem, option: MenuOption, qty: number): CartLine {
  return {
    key: lineKey(item.id, option.label),
    itemId: item.id,
    name: item.name,
    option: item.options.length > 1 ? option.label : undefined,
    unitPrice: option.price,
    qty,
  };
}

/**
 * Rebuilds a saved cart from the current menu. Names and prices always come
 * from the menu; items that are gone and broken entries are dropped.
 */
export function restoreLines(saved: unknown, menu: MenuCategory[]): CartLine[] {
  if (!Array.isArray(saved)) return [];
  const qtyByKey = new Map<unknown, unknown>(saved.map((l) => [l?.key, l?.qty]));
  const found = new Map<string, CartLine>();
  for (const item of menu.flatMap((c) => c.items)) {
    for (const option of item.options) {
      const key = lineKey(item.id, option.label);
      const qty = qtyByKey.get(key);
      if (Number.isSafeInteger(qty) && (qty as number) > 0) found.set(key, toLine(item, option, qty as number));
    }
  }
  // Keep the order the customer added things in.
  return [...qtyByKey.keys()].flatMap((key) => found.get(key as string) ?? []);
}
