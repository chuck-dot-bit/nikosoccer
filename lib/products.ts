export type ProductSlot = {
  id: string;
  category: "Gloves" | "Apparel" | "Training";
  name: string;
  blurb: string;
  /** HTTPS affiliate URL. Null until a real program is connected. */
  href: string | null;
  /** Real price text only. Never invent one. */
  price: string | null;
  /** Merchant name shown beside a live link. */
  merchant: string | null;
};

export const products: ProductSlot[] = [
  {
    id: "match-gloves",
    category: "Gloves",
    name: "Match gloves",
    blurb: "A game-day glove with a durable latex palm.",
    href: null,
    price: null,
    merchant: null,
  },
  {
    id: "training-gloves",
    category: "Gloves",
    name: "Training gloves",
    blurb: "A tougher palm for everyday reps on turf.",
    href: null,
    price: null,
    merchant: null,
  },
  {
    id: "grip",
    category: "Gloves",
    name: "Glove care",
    blurb: "A wash and a grip spray for wet nights.",
    href: null,
    price: null,
    merchant: null,
  },
  {
    id: "jersey",
    category: "Apparel",
    name: "Keeper jersey",
    blurb: "A padded training top for shot work.",
    href: null,
    price: null,
    merchant: null,
  },
  {
    id: "balls",
    category: "Training",
    name: "Training balls",
    blurb: "Balls for shot-stopping and for distribution.",
    href: null,
    price: null,
    merchant: null,
  },
  {
    id: "markers",
    category: "Training",
    name: "Agility markers",
    blurb: "Cones and poles for footwork before the dive.",
    href: null,
    price: null,
    merchant: null,
  },
];

/** Only an https link can become a product button. Anything else stays a slot. */
export function productHref(url: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}
