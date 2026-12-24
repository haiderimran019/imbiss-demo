# Imbiss ordering site (unofficial demo)

A phone-first ordering site for Imbiss, a burger place in Lahore, made as a concept to show the
owner.

**Live demo:** https://haiderimran019.github.io/imbiss-demo/

> **Unofficial.** Made by Haider Imran. Not affiliated with or endorsed by Imbiss. It takes no real
> orders or payments, and it asks search engines not to list it.

![The menu page with category tabs, a search box and burger cards](docs/screenshot.png)

## What you can do

- Pick a branch, browse 32 menu items and search them by name, ingredient or tag.
- Choose a size, change quantities and see the total.
- Check out for pickup or delivery. The order opens in WhatsApp as a ready-made message.
- Collect stamps on a loyalty card. The 6th burger is free.
- See what an owner page could look like, with made-up numbers.

## How it works

- Built with Next.js, TypeScript and Tailwind CSS, and exported as plain static files.
- There is no server and no database. The cart, branch and stamps are saved in your browser.
- A saved cart is rebuilt from the current menu when the page loads, so it never shows an old price.
- The menu, reviews and owner numbers are simple files in `data/`. Brand text and branches are in
  `lib/config.ts`.
- Every push to `main` is linted, tested and published to GitHub Pages.

## Run it

You need Node.js 22.18 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 and use your browser's phone view. To check and build it:

```bash
npm run lint
npm test
npm run build
```

The finished site is in `out/`. Any static file server can show it, for example
`python3 -m http.server -d out`.

Want to change the menu, colours or WhatsApp number? See [docs/customise.md](docs/customise.md).

## Limits

- No WhatsApp number is set, so WhatsApp asks you who to send the order to. Nothing reaches Imbiss.
- Tenders, drinks and deals are samples and are marked that way. The other items and prices were
  copied from the restaurant's Instagram menu and may be out of date.
- The reviews are real Google reviews from December 2026, some shortened. They do not update.
- Stamps are a demo. Anyone can add one, and they stay in one browser.
- The tests cover menu search, the saved cart and the menu data, not the pages themselves.

## Licence

No licence has been chosen for the code. The Imbiss name and menu photos belong to Imbiss, and the
reviews belong to their authors.
