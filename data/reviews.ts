// Google reviews of Imbiss from Google Search (Dec 2026). Cuts are marked with "…"
// and only punctuation/capitals were tidied; no words were changed.
// Reviewer names are shortened to first name + initial. Photos are Imbiss
// menu photos of the items each review mentions, not the reviewers' own photos.

export const RATINGS = [
  { branch: "Faisal Town", rating: 4.8, count: "1.8K" },
  { branch: "Johar Town", rating: 5.0, count: "209" },
];

export type Review = {
  name: string;
  badge?: string;
  stars: number;
  when: string;
  text: string;
  image?: string;
  imageAlt?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Hassan T.",
    stars: 5,
    when: "2 weeks ago",
    text: "Very nice food 10/10 the wings and the beef burger was beyond expectation",
    image: "/menu/korean-wings.webp",
    imageAlt: "Korean wings",
  },
  {
    name: "Wareeza B.",
    badge: "Local Guide",
    stars: 5,
    when: "3 weeks ago",
    text: "The food was nice with brilliant atmosphere and shahid was there to serve ❤️",
    image: "/menu/okhlahoma.webp",
    imageAlt: "Okhlahoma beef burger",
  },
  {
    name: "Asila M.",
    stars: 5,
    when: "2 months ago",
    text: "Food was really exceptional. Service was really good… behaviour of staff was commendable. Will recommend everyone",
    image: "/menu/nashville-mess.webp",
    imageAlt: "Nashville Mess chicken burger",
  },
  {
    name: "Z.",
    badge: "Local Guide",
    stars: 4,
    when: "4 months ago",
    text: "…lately when I visited they have improved a lot. The food quality plus taste is too good. Definitely worth a try and the staff is very polite too.",
    image: "/menu/loaded-fries.webp",
    imageAlt: "Loaded fries",
  },
  {
    name: "Google reviewer",
    stars: 5,
    when: "5 months ago",
    text: "It was a nice experience. Food tastes really good drinks are refreshing and tasty.",
    image: "/menu/main-character.webp",
    imageAlt: "Main Character beef burger",
  },
];
