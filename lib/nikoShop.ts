import catalog from "@/data/nikoShopCatalog.json";

export const shopFilters = [
  "All",
  "Gloves",
  "Protection",
  "Grip & Care",
  "Training Gear",
  "Boots & Bags",
] as const;

export type ShopFilter = (typeof shopFilters)[number];
export type ShopCategory = Exclude<ShopFilter, "All">;

export type ShopProduct = {
  id: string;
  category: ShopCategory;
  subCategory: string;
  brand: string;
  name: string;
  approx_price: string;
  why_niko_recommends: string;
  asin_ca: string;
  asin_us: string;
};

export type ShopCard = Omit<ShopProduct, "asin_ca" | "asin_us"> & {
  href: string;
};

export const amazonAssociateTag = "nikosoccer20-20";

export const nikoShopCatalog = catalog as ShopProduct[];

export function amazonCaHref(asinCa: string): string {
  return `https://www.amazon.ca/dp/${asinCa}?tag=${amazonAssociateTag}`;
}

export const nikoShopCards: ShopCard[] = nikoShopCatalog.map(({ asin_ca, asin_us: _asinUs, ...card }) => {
  if (!asin_ca) {
    throw new Error(`Shop product is missing asin_ca: ${card.id}`);
  }
  return { ...card, href: amazonCaHref(asin_ca) };
});
