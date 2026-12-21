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

export type ShopCard = Omit<ShopProduct, "asin_ca" | "asin_us">;

export const nikoShopCatalog = catalog as ShopProduct[];

export const nikoShopCards: ShopCard[] = nikoShopCatalog.map(
  ({ asin_ca: _asinCa, asin_us: _asinUs, ...card }) => card,
);
