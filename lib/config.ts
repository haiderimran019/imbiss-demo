// ─────────────────────────────────────────────────────────────
// Site config. Change these values to update the whole site.
// ─────────────────────────────────────────────────────────────

/**
 * WhatsApp number that receives demo orders. While this is not a real number,
 * WhatsApp opens with the order text and asks who to send it to.
 * Country code + number, digits only, no "+" and no leading 0.
 * Example for 0300 1234567 → "923001234567"
 */
export const DEMO_WHATSAPP_NUMBER = "92XXXXXXXXXX";

export const DEMO_AUTHOR = "Haider Imran";

export const BRAND = {
  name: "Imbiss",
  logoText: "IMBiSS",
  tagline: "Every bite, a different vibe",
  funLine: "Attendance low, appetite high",
  hours: "12pm – 2am",
};

export const INSTAGRAM = {
  handle: "@imbiss.pk",
  url: "https://www.instagram.com/imbiss.pk",
};

export type Branch = {
  id: string;
  name: string;
  area: string;
  phone: string;
  /**
   * What Google Maps searches for. Swap in an exact address or
   * "lat,lng" (e.g. "31.4805,74.3039") to pin the exact spot.
   */
  mapQuery: string;
};

export const BRANCHES: Branch[] = [
  { id: "faisal-town", name: "Faisal Town", area: "Faisal Town, Lahore", phone: "0323 2000888", mapQuery: "Imbiss Faisal Town Lahore" },
  { id: "johar-town", name: "Johar Town", area: "Johar Town, Lahore", phone: "0328 8784444", mapQuery: "Imbiss Johar Town Lahore" },
];

export const mapsLink = (b: Branch) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`;
export const mapsEmbed = (b: Branch) =>
  `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&z=15&output=embed`;

/** Loyalty card: number of slots on the card. The last slot is the free burger. */
export const LOYALTY_SLOTS = 6;

/** True while the WhatsApp number above is still the placeholder. */
export const isWhatsAppNumberPlaceholder = !/^\d{10,15}$/.test(DEMO_WHATSAPP_NUMBER);
