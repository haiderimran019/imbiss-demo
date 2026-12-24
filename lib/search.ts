import type { MenuCategory } from "@/data/menu";

/** Lowercase words without accents or punctuation, so "jalapeno" finds "Jalapeño". */
export function searchWords(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[\p{M}'’‘]/gu, "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/** Items whose name, description, tag or category contain every word typed. */
export function searchMenu(menu: MenuCategory[], query: string): MenuCategory[] {
  const words = searchWords(query);
  if (words.length === 0) return menu;
  return menu
    .map((c) => ({
      ...c,
      items: c.items.filter((item) => {
        const text = searchWords([item.name, item.description, item.tag ?? "", c.name].join(" ")).join(" ");
        return words.every((w) => text.includes(w));
      }),
    }))
    .filter((c) => c.items.length > 0);
}
