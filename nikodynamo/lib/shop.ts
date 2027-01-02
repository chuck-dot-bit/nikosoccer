import catalog from "@/data/shopCatalog.json";
import sportCatalogJson from "@/data/sportCatalog.json";
import { marketplaceHasOwnTag, resolvedAmazonTag } from "@/lib/amazonShopConfig";

export const shopFilters = [
  "All",
  "Women's",
  "Gloves",
  "Protection",
  "Grip & Care",
  "Training Gear",
  "Boots & Bags",
] as const;

export type ShopFilter = (typeof shopFilters)[number];
export type ShopCategory = Exclude<ShopFilter, "All" | "Women's">;

export const shopMarketplaceIds = ["ca", "us", "uk", "de", "fr", "es", "it"] as const;
export type ShopMarketplaceId = (typeof shopMarketplaceIds)[number];

export const shopMarketplaceStorageKey = "nikodynamo-shop-marketplace";

export type ShopMarketplace = {
  id: ShopMarketplaceId;
  host: string;
  tag: string;
  countryCode: string;
};

export type ShopListing = {
  asin: string;
  youth?: boolean;
};

export type ShopProduct = {
  id: string;
  category: ShopCategory;
  subCategory: string;
  brand: string;
  name: string;
  why_we_recommend: string;
  aleks?: boolean;
  bestSeller?: boolean;
  listings: Partial<Record<ShopMarketplaceId, ShopListing>>;
};

export type ShopCard = {
  id: string;
  category: string;
  subCategory: string;
  brand: string;
  name: string;
  why_we_recommend: string;
  aleks?: boolean;
  bestSeller?: boolean;
  href: string;
  youth: boolean;
};

const marketplaceHosts: Record<ShopMarketplaceId, string> = {
  ca: "www.amazon.ca",
  us: "www.amazon.com",
  uk: "www.amazon.co.uk",
  de: "www.amazon.de",
  fr: "www.amazon.fr",
  es: "www.amazon.es",
  it: "www.amazon.it",
};

const marketplaceCountryCodes: Record<ShopMarketplaceId, string> = {
  ca: "CA",
  us: "US",
  uk: "GB",
  de: "DE",
  fr: "FR",
  es: "ES",
  it: "IT",
};

export const shopCatalog = catalog as ShopProduct[];

export const shopMarketplaces: ShopMarketplace[] = shopMarketplaceIds.map((id) => ({
  id,
  host: marketplaceHosts[id],
  tag: marketplaceHasOwnTag(id) ? resolvedAmazonTag(id) : "",
  countryCode: marketplaceCountryCodes[id],
}));

export function isShopMarketplaceId(value: string): value is ShopMarketplaceId {
  return (shopMarketplaceIds as readonly string[]).includes(value);
}

export function marketplaceDisplayHost(id: ShopMarketplaceId): string {
  return marketplaceById(id).host.replace(/^www\./, "").replace(/^amazon/, "Amazon");
}

export function marketplaceById(id: ShopMarketplaceId): ShopMarketplace {
  const marketplace = shopMarketplaces.find((item) => item.id === id);
  if (!marketplace) {
    throw new Error(`Unknown shop marketplace: ${id}`);
  }
  return marketplace;
}

export function enabledShopMarketplaces(): ShopMarketplace[] {
  return shopMarketplaces.filter((marketplace) => marketplace.tag.length > 0);
}

export function isShopMarketplaceEnabled(id: ShopMarketplaceId): boolean {
  return marketplaceById(id).tag.length > 0;
}

export function amazonShopHref(marketplaceId: ShopMarketplaceId, asin: string): string {
  const marketplace = marketplaceById(marketplaceId);
  const tag = marketplace.tag || resolvedAmazonTag(marketplaceId);
  return `https://${marketplace.host}/dp/${asin}?tag=${tag}`;
}

export function shopCardsFor(marketplaceId: ShopMarketplaceId): ShopCard[] {
  if (!isShopMarketplaceEnabled(marketplaceId)) return [];

  const cards: ShopCard[] = [];
  for (const product of shopCatalog) {
    const listing = product.listings[marketplaceId];
    if (!listing?.asin) continue;
    cards.push({
      id: product.id,
      category: product.category,
      subCategory: product.subCategory,
      brand: product.brand,
      name: product.name,
      why_we_recommend: product.why_we_recommend,
      aleks: Boolean(product.aleks),
      bestSeller: Boolean(product.bestSeller),
      href: amazonShopHref(marketplaceId, listing.asin),
      youth: Boolean(listing.youth),
    });
  }
  return leadWithFootwear(cards);
}

export const sportShopIds = [
  "hockey",
  "cfl",
  "nfl",
  "lacrosse",
  "handball",
  "rugby",
  "padel",
  "pickleball",
  "training",
  "fitness",
  "running",
] as const;
export type SportShopId = (typeof sportShopIds)[number];

export type SportProduct = {
  id: string;
  sport: SportShopId | "football-women";
  category: string;
  subCategory: string;
  brand: string;
  name: string;
  why_we_recommend: string;
  aleks?: boolean;
  aleksSports?: SportShopId[];
  bestSeller?: boolean;
  listings: Partial<Record<ShopMarketplaceId, ShopListing>>;
};

export const sportCatalog = sportCatalogJson as SportProduct[];

function sportProductMatches(product: SportProduct, sport: SportShopId, audience: "all" | "aleks"): boolean {
  if (audience === "aleks") {
    if (
      sport === "handball" ||
      sport === "rugby" ||
      sport === "padel" ||
      sport === "pickleball" ||
      sport === "training" ||
      sport === "fitness" ||
      sport === "running"
    ) {
      return product.sport === sport;
    }
    if (!product.aleks) return false;
    if (sport === "hockey" || sport === "lacrosse") return product.sport === sport;
    return Boolean(product.aleksSports?.includes(sport));
  }
  return product.sport === sport && !product.aleks;
}

export function sportFiltersFor(sport: SportShopId, audience: "all" | "aleks" = "all"): string[] {
  const categories = new Set<string>();
  for (const product of sportCatalog) {
    if (!sportProductMatches(product, sport, audience)) continue;
    categories.add(product.category);
  }
  return ["All", ...categories];
}

export function sportCardsFor(
  marketplaceId: ShopMarketplaceId,
  sport: SportShopId,
  audience: "all" | "aleks" = "all",
): ShopCard[] {
  if (!isShopMarketplaceEnabled(marketplaceId)) return [];
  const cards: ShopCard[] = [];
  for (const product of sportCatalog) {
    if (!sportProductMatches(product, sport, audience)) continue;
    const listing = product.listings[marketplaceId];
    if (!listing?.asin) continue;
    cards.push({
      id: product.id,
      category: product.category,
      subCategory: product.subCategory,
      brand: product.brand,
      name: product.name,
      why_we_recommend: product.why_we_recommend,
      aleks: Boolean(product.aleks),
      bestSeller: Boolean(product.bestSeller),
      href: amazonShopHref(marketplaceId, listing.asin),
      youth: Boolean(listing.youth),
    });
  }
  return leadWithFootwear(cards);
}

const leadCategories = new Set([
  "Court Shoes",
  "Boots",
  "Boots & Bags",
  "Footwear",
  "Walking Shoes",
  "Running Shoes",
  "Training Shoes",
  "Cleats",
  "Skates",
  "Compression",
  "Base Layers",
  "Apparel",
]);

function leadWithFootwear(cards: ShopCard[]): ShopCard[] {
  return cards
    .map((card, index) => ({ card, index }))
    .sort((a, b) => {
      const aLead = leadCategories.has(a.card.category) ? 0 : 1;
      const bLead = leadCategories.has(b.card.category) ? 0 : 1;
      const aBest = a.card.bestSeller ? 0 : 1;
      const bBest = b.card.bestSeller ? 0 : 1;
      return aLead - bLead || aBest - bBest || a.index - b.index;
    })
    .map((entry) => entry.card);
}

const canadaTimeZones = new Set([
  "America/St_Johns",
  "America/Halifax",
  "America/Glace_Bay",
  "America/Moncton",
  "America/Goose_Bay",
  "America/Blanc-Sablon",
  "America/Toronto",
  "America/Nipigon",
  "America/Thunder_Bay",
  "America/Iqaluit",
  "America/Pangnirtung",
  "America/Atikokan",
  "America/Winnipeg",
  "America/Rainy_River",
  "America/Resolute",
  "America/Rankin_Inlet",
  "America/Regina",
  "America/Swift_Current",
  "America/Edmonton",
  "America/Cambridge_Bay",
  "America/Yellowknife",
  "America/Inuvik",
  "America/Creston",
  "America/Dawson_Creek",
  "America/Fort_Nelson",
  "America/Vancouver",
  "America/Whitehorse",
  "America/Dawson",
]);

const unitedStatesTimeZones = new Set([
  "America/New_York",
  "America/Detroit",
  "America/Kentucky/Louisville",
  "America/Kentucky/Monticello",
  "America/Indiana/Indianapolis",
  "America/Indiana/Vincennes",
  "America/Indiana/Winamac",
  "America/Indiana/Marengo",
  "America/Indiana/Petersburg",
  "America/Indiana/Vevay",
  "America/Chicago",
  "America/Indiana/Tell_City",
  "America/Indiana/Knox",
  "America/Menominee",
  "America/North_Dakota/Center",
  "America/North_Dakota/New_Salem",
  "America/North_Dakota/Beulah",
  "America/Denver",
  "America/Boise",
  "America/Phoenix",
  "America/Los_Angeles",
  "America/Anchorage",
  "America/Juneau",
  "America/Sitka",
  "America/Metlakatla",
  "America/Yakutat",
  "America/Nome",
  "America/Adak",
  "Pacific/Honolulu",
  "America/Puerto_Rico",
]);

const europeTimeZones: Partial<Record<string, ShopMarketplaceId>> = {
  "Europe/London": "uk",
  "Europe/Belfast": "uk",
  "Europe/Berlin": "de",
  "Europe/Busingen": "de",
  "Europe/Paris": "fr",
  "Europe/Madrid": "es",
  "Africa/Ceuta": "es",
  "Atlantic/Canary": "es",
  "Europe/Rome": "it",
};

function localeRegion(locale: string): string | null {
  const normalized = locale.trim().replace("_", "-");
  const parts = normalized.split("-");
  if (parts.length < 2) return null;
  const region = parts[parts.length - 1]?.toUpperCase();
  return region && region.length === 2 ? region : null;
}

function marketplaceFromCountryCode(code: string): ShopMarketplaceId | null {
  const match = shopMarketplaces.find((marketplace) => marketplace.countryCode === code);
  return match?.id ?? null;
}

export function detectShopMarketplace(input?: {
  timeZone?: string;
  locales?: readonly string[];
}): ShopMarketplaceId {
  const enabled = new Set(enabledShopMarketplaces().map((marketplace) => marketplace.id));
  const fallback: ShopMarketplaceId = enabled.has("ca") ? "ca" : (enabledShopMarketplaces()[0]?.id ?? "ca");

  const timeZone = input?.timeZone ?? "";
  if (canadaTimeZones.has(timeZone) && enabled.has("ca")) return "ca";
  if (unitedStatesTimeZones.has(timeZone) && enabled.has("us")) return "us";
  const europeMatch = europeTimeZones[timeZone];
  if (europeMatch && enabled.has(europeMatch)) return europeMatch;

  for (const locale of input?.locales ?? []) {
    const region = localeRegion(locale);
    if (!region) continue;
    const marketplaceId = marketplaceFromCountryCode(region);
    if (marketplaceId && enabled.has(marketplaceId)) return marketplaceId;
  }

  return fallback;
}

export function resolveShopMarketplace(stored: string | null, detected: ShopMarketplaceId): ShopMarketplaceId {
  if (stored && isShopMarketplaceId(stored) && isShopMarketplaceEnabled(stored)) {
    return stored;
  }
  if (isShopMarketplaceEnabled(detected)) return detected;
  return enabledShopMarketplaces()[0]?.id ?? "ca";
}

const languageMarketplace: Partial<Record<string, ShopMarketplaceId>> = {
  fr: "fr",
  de: "de",
  it: "it",
  es: "es",
  nl: "de",
  pl: "de",
  sv: "de",
};

export function marketplaceForShopLanguage(locale: string): ShopMarketplaceId | null {
  const mapped = languageMarketplace[locale];
  if (mapped && isShopMarketplaceEnabled(mapped)) return mapped;
  return null;
}

export function readBrowserShopMarketplace(locale = "en"): ShopMarketplaceId {
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(shopMarketplaceStorageKey);
  } catch {
    stored = null;
  }

  const languageDefault = marketplaceForShopLanguage(locale);
  const detected = languageDefault ?? detectShopMarketplace({
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    locales: navigator.languages?.length ? navigator.languages : [navigator.language],
  });

  return resolveShopMarketplace(stored, detected);
}

export function rememberShopMarketplace(id: ShopMarketplaceId): void {
  try {
    window.localStorage.setItem(shopMarketplaceStorageKey, id);
  } catch {
    // Ignore private-mode storage failures; the in-page choice still applies.
  }
}

export function shopCardsForAudience(
  marketplaceId: ShopMarketplaceId,
  audience: "all" | "aleks" = "all",
): ShopCard[] {
  const cards = shopCardsFor(marketplaceId);
  if (audience === "aleks") return cards.filter((card) => card.aleks);
  return cards;
}

export const defaultShopCards: ShopCard[] = shopCardsFor("ca");

