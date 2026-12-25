# Changing the site

## WhatsApp number

`lib/config.ts` holds `DEMO_WHATSAPP_NUMBER`. It is a placeholder, so WhatsApp opens with the order
text and asks who to send it to. To send every order to one number, set it to country code + number,
digits only:

```ts
export const DEMO_WHATSAPP_NUMBER = "923001234567";
```

## Menu

Edit `data/menu.ts`. Each category has `items`; each item looks like:

```ts
{
  id: "classic-beef",            // unique, lowercase-with-dashes
  name: "Classic Beef",
  description: "Australian beef, cheese, …",
  options: sd(780, 1130),        // Single / Double prices; or one(890) for a single price
  emoji: "🍔",                   // shown on the placeholder image
  image: "/menu/classic-beef.webp", // optional: put the photo in public/menu/
  tag: "Best seller",            // optional badge
}
```

- Custom sizes: `options: [{ label: "3 pcs", price: 690 }, { label: "5 pcs", price: 1090 }]`
- Category tabs follow the order of the `MENU` array.
- Tenders, Drinks and Deals are made up (marked `PLACEHOLDER` in the file). If you replace them, also
  remove the "Sample" `note` on that category.
- After a change, run `npm test`. It checks that ids are unique and prices are whole numbers.

## Colours and fonts

Colours live in `app/globals.css` under `@theme`:

| Token | Value | Used for |
|---|---|---|
| `--color-cream` | `#f3eee3` | Page background, text on dark |
| `--color-paper` | `#fffdf8` | Cards |
| `--color-teal` | `#5e7f86` | Logo teal: hero, active elements |
| `--color-teal-deep` | `#46636a` | Teal surfaces with small text (stamp card) |
| `--color-teal-dark` | `#2f474d` | Header, footer, active tab, selected size |
| `--color-teal-soft` | `#dfe8e9` | Light teal chips |
| `--color-ink` | `#0f1a1c` | Body text, buttons, "How it works" band |
| `--color-cheese` | `#f2b544` | Highlights: banner, badges, stamps, rewards |
| `--color-chipotle` | `#c2410c` | Prices, "Spicy" tag, small labels |

Use them in classes as `bg-teal`, `text-cream`, `bg-ink` and so on.
Fonts (Fredoka for headlines, Inter for body) are set in `app/layout.tsx`.

## Other things to edit

- Brand text, hours, branches, branch phones, Instagram link: `lib/config.ts`
- Branch maps: `mapQuery` on each branch in `lib/config.ts` (an address or "lat,lng" pins it exactly)
- Reviews: `data/reviews.ts`
- Owner page numbers (made up): `data/owner-stats.ts`
- Demo banner text: `components/DemoBanner.tsx`

## Hosting

The site is a static export (`output: "export"` in `next.config.ts`). The workflow in
`.github/workflows/pages.yml` lints, tests, builds and publishes it to GitHub Pages on every push to
`main`. GitHub Pages serves it from `/imbiss-demo/`, so the workflow sets `PAGES_BASE_PATH`.
