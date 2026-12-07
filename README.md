# Imbiss: ordering site concept demo

An **unofficial** concept demo of a mobile-first ordering site for Imbiss (Lahore), made by Haider Imran to pitch to the owner.
It takes no real orders or payments. Orders open as a WhatsApp message to a demo number. All pages are `noindex, nofollow` and `robots.txt` blocks all crawlers.

Next.js (App Router) + TypeScript + Tailwind CSS v4. No backend, no database.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use your browser's phone view (375px) to see it the way customers would.

## Hosting

### GitHub Pages (set up)
The site is a static export (`output: "export"` in `next.config.ts`). The workflow in `.github/workflows/pages.yml` rebuilds and publishes it on every push to `main`:

```bash
git add -A && git commit -m "Update menu" && git push
```

Progress shows in the repo's **Actions** tab, and the site updates about a minute later.

### Vercel (optional)
Import the repo at https://vercel.com/new and click **Deploy**; no settings needed.

> `npm run dev` is the way to preview locally. `npm start` does not work with a static export; to test the built site, run `npx serve out` after `npm run build`.

## Change the WhatsApp number

Edit `lib/config.ts`:

```ts
export const DEMO_WHATSAPP_NUMBER = "923001234567"; // country code + number, digits only
```

Until you change it, the cart shows a red reminder under the button.

## Change the menu

Edit `data/menu.ts`. Each category has `items`; each item looks like:

```ts
{
  id: "classic-beef",            // unique, lowercase-with-dashes
  name: "Classic Beef",
  description: "Australian beef, cheese, …",
  options: sd(780, 1130),        // Single / Double prices; or one(890) for a single price
  emoji: "🍔",                   // shown on the placeholder image
  image: "/menu/classic-beef.jpg", // optional: put the photo in public/menu/
  tag: "Best seller",            // optional badge
}
```

- Custom sizes: `options: [{ label: "3 pcs", price: 690 }, { label: "5 pcs", price: 1090 }]`
- Category tabs follow the order of the `MENU` array.
- Burgers, wraps, wings, pasta, fries and sauces were copied from the Menu highlight on @imbiss.pk. **Tenders, Drinks and Deals are placeholders** (marked `PLACEHOLDER` in the file).

## Change colours and fonts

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

Item photos in `public/menu/` were cropped from the Imbiss menu board; drinks still use emoji placeholders.

## Other things to edit

- Brand text, hours, branches, branch phones, Instagram link: `lib/config.ts`
- Branch maps: `mapQuery` on each branch in `lib/config.ts` (an address or "lat,lng" pins it exactly)
- Owner dashboard numbers (sample data): `data/owner-stats.ts`
- Demo banner text: `components/DemoBanner.tsx`

## Project layout

```
app/            pages: / (home), /menu, /club, /owner, robots.txt
components/     UI: header, cart drawer, branch picker, menu, stamp card…
data/           menu.ts, owner-stats.ts
lib/            config.ts, whatsapp.ts (message builder), utils.ts
```

Cart, chosen branch and loyalty stamps are stored in the browser's localStorage (every access wrapped in try/catch, so private mode still works).
