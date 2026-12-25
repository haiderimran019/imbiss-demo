// ─────────────────────────────────────────────────────────────
// MENU DATA. Edit this file to change what shows on /menu.
//
// - Prices are in Rs. (numbers only, no commas).
// - An item with one option shows one price; an item with two
//   (e.g. Single / Double) lets the customer pick.
// - `image` is optional: put a photo in /public/menu/ and set
//   image: "/menu/classic-beef.jpg". Without it a placeholder shows.
// - Items marked "PLACEHOLDER" are made up for the demo.
//   Their category `note` says so on the page.
// - Burgers, wraps, wings, pasta, fries and sauces were copied from the
//   Menu highlight on @imbiss.pk. Check them before showing the site.
// ─────────────────────────────────────────────────────────────

export type MenuOption = { label: string; price: number };

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  options: MenuOption[];
  emoji: string; // shown on the placeholder image
  image?: string;
  tag?: string; // small badge, e.g. "Best seller"
};

export type MenuCategory = {
  id: string;
  name: string;
  note?: string;
  items: MenuItem[];
};

export const MENU_NOTE = "All prices are exclusive of taxes";

const sd = (single: number, double: number): MenuOption[] => [
  { label: "Single", price: single },
  { label: "Double", price: double },
];
const one = (price: number): MenuOption[] => [{ label: "Regular", price }];

export const MENU: MenuCategory[] = [
  {
    id: "beef-burgers",
    name: "Beef Burgers",
    note: "Triple patty and cheese +Rs. 350",
    items: [
      { id: "classic-beef", image: "/menu/classic-beef.webp", name: "Classic Beef", emoji: "🍔", options: sd(780, 1130), description: "Australian beef, cheese, iceberg, onion wheels, garlic mayo & OG sauce" },
      { id: "okhlahoma", image: "/menu/okhlahoma.webp", name: "Okhlahoma", emoji: "🍔", options: sd(830, 1180), tag: "Best seller", description: "Australian beef, cheese, iceberg, caramelized onions, crispy onions, garlic mayo & OG sauce" },
      { id: "dynashroom", image: "/menu/dynashroom.webp", name: "Dynashroom", emoji: "🍄", options: sd(810, 1160), description: "Australian beef, cheese, iceberg, pan-roasted mushrooms & onions, gherkins, garlic mayo & dynamite sauce" },
      { id: "bacon-beast", image: "/menu/bacon-beast.webp", name: "Bacon Beast", emoji: "🥓", options: sd(880, 1330), description: "Australian beef, cheese, iceberg, turkey bacon, garlic mayo, gochu sauce & cowboy sauce" },
      { id: "main-character", image: "/menu/main-character.webp", name: "Main Character", emoji: "🍔", options: sd(890, 1330), tag: "New", description: "Australian beef, cheese, sautéed mushrooms & onions, creamy spinach, chilli chaos sauce & garlic mayo" },
    ],
  },
  {
    id: "chicken-burgers",
    name: "Chicken Burgers",
    note: "Cheese slice +Rs. 100",
    items: [
      { id: "tangy-attack", image: "/menu/tangy-attack.webp", name: "Tangy Attack", emoji: "🍗", options: sd(770, 1070), description: "Crispy chicken dipped in sweet and sour sauce, iceberg, garlic mayo & chipotle sauce" },
      { id: "nashville-mess", image: "/menu/nashville-mess.webp", name: "Nashville Mess", emoji: "🌶️", options: sd(790, 1090), tag: "Spicy", description: "Nashville oil dipped chicken dusted with spicy masala, iceberg, jalapeño sauce & chipotle sauce" },
      { id: "fillet-fusion", image: "/menu/fillet-fusion.webp", name: "Fillet Fusion", emoji: "🍗", options: sd(780, 1080), description: "Tempura fillet, iceberg, jalapeños & jalapeño sauce" },
      { id: "tokyo-chipotle", image: "/menu/tokyo-chipotle.webp", name: "Tokyo Chipotle", emoji: "🍗", options: sd(780, 1080), description: "Crispy chicken, iceberg, garlic mayo & chipotle sauce" },
      { id: "korean-drip", image: "/menu/korean-drip.webp", name: "Korean Drip", emoji: "🍯", options: sd(890, 1180), description: "Korean glazed chicken, iceberg, garlic mayo & gochu sauce" },
    ],
  },
  {
    id: "wraps",
    name: "Wraps",
    items: [
      { id: "jack-n-jala", image: "/menu/jack-n-jala.webp", name: "Jack n' Jala", emoji: "🌯", options: one(890), description: "Tender chicken, fries, iceberg, jalapeños, garlic mayo, big jack sauce & jalapeño sauce" },
      { id: "chipotle-volte", image: "/menu/chipotle-volte.webp", name: "Chipotle Volte", emoji: "🌯", options: one(890), description: "Tender chicken, fries, iceberg, gherkins, garlic mayo, big jack sauce & chipotle sauce" },
    ],
  },
  {
    id: "tenders",
    name: "Tenders",
    note: "Sample prices for this demo",
    items: [
      // PLACEHOLDER prices
      { id: "nashville-tenders", name: "Nashville Tenders", emoji: "🔥", options: [{ label: "3 pcs", price: 690 }, { label: "5 pcs", price: 1090 }], description: "Hand-breaded tenders in Nashville hot oil, with a dip" },
      { id: "bbq-sriracha-tenders", name: "BBQ Sriracha Tenders", emoji: "🍗", options: [{ label: "3 pcs", price: 690 }, { label: "5 pcs", price: 1090 }], description: "Crispy tenders tossed in smoky BBQ sriracha glaze" },
    ],
  },
  {
    id: "wings",
    name: "Wings",
    note: "6 pieces per serving",
    items: [
      { id: "thai-wings", image: "/menu/thai-wings.webp", name: "Thai Sweet Chilli Wings", emoji: "🍗", options: one(720), description: "Crispy wings in sticky Thai sweet chilli sauce (6 pcs)" },
      { id: "bbq-wings", image: "/menu/bbq-wings.webp", name: "BBQ Wings", emoji: "🍗", options: one(720), description: "Smoky BBQ glazed wings (6 pcs)" },
      { id: "dynamite-wings", image: "/menu/dynamite-wings.webp", name: "Dynamite Wings", emoji: "💥", options: one(720), description: "Creamy, spicy dynamite wings (6 pcs)" },
      { id: "korean-wings", image: "/menu/korean-wings.webp", name: "Korean Wings", emoji: "🔥", options: one(720), description: "Sesame-topped Korean gochu glazed wings (6 pcs)" },
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    items: [
      { id: "alfredo-pasta", image: "/menu/alfredo-pasta.webp", name: "Alfredo Pasta", emoji: "🍝", options: one(940), description: "Pasta made with Parmesan cheese, sun-dried mushrooms, alfredo sauce, served with crumb fried chicken" },
      { id: "mac-n-loaded", image: "/menu/mac-n-loaded.webp", name: "Mac N' Loaded", emoji: "🧀", options: one(960), description: "Mac n cheese stacked with crispy fries, golden chicken, big jack sauce & chipotle sauce" },
    ],
  },
  {
    id: "fries",
    name: "Fries",
    items: [
      { id: "crinkle-fries", image: "/menu/crinkle-fries.webp", name: "Crinkle Fries", emoji: "🍟", options: one(350), description: "Classic crinkle-cut fries, salted" },
      { id: "loaded-fries", image: "/menu/loaded-fries.webp", name: "Loaded Fries", emoji: "🍟", options: one(760), tag: "Share it", description: "Curly fries loaded with chicken, jalapeños and house sauces" },
      { id: "curly-fries", image: "/menu/curly-fries.webp", name: "Curly Fries", emoji: "🌀", options: one(420), description: "Seasoned curly fries" },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    note: "Sample items for this demo",
    items: [
      // PLACEHOLDER items and prices
      { id: "mint-lemonade", name: "Mint Lemonade", emoji: "🍋", options: one(450), description: "Fresh lemon, mint and crushed ice" },
      { id: "berry-shake", name: "Berry Blast Shake", emoji: "🥤", options: one(650), description: "Mixed berry milkshake" },
      { id: "soft-drink", name: "Soft Drink", emoji: "🥤", options: one(150), description: "Chilled can, ask for flavours" },
    ],
  },
  {
    id: "deals",
    name: "Deals",
    note: "Sample deals for this demo",
    items: [
      // PLACEHOLDER deals
      { id: "student-deal", name: "Student Deal", emoji: "🎒", options: one(1150), tag: "Students", description: "Classic Beef (single) + crinkle fries + soft drink" },
      { id: "duo-deal", name: "Duo Deal", emoji: "👯", options: one(2290), description: "Any 2 single burgers + loaded fries + 2 soft drinks" },
      { id: "squad-deal", name: "Squad Deal", emoji: "🎉", options: one(4390), description: "4 single burgers + 6 wings + 2 curly fries + 4 soft drinks" },
    ],
  },
  {
    id: "sauces",
    name: "Sauces",
    items: [
      { id: "garlic-mayo", image: "/menu/garlic-mayo.webp", name: "Garlic Mayo", emoji: "🧄", options: one(130), description: "House garlic mayo dip" },
      { id: "chipotle-sauce", image: "/menu/chipotle-sauce.webp", name: "Chipotle Sauce", emoji: "🌶️", options: one(130), description: "Smoky chipotle dip" },
      { id: "jalapeno-sauce", image: "/menu/jalapeno-sauce.webp", name: "Jalapeño Sauce", emoji: "🫑", options: one(130), description: "Zingy jalapeño dip" },
    ],
  },
];
