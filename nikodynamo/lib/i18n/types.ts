import type { ShopFilter, ShopMarketplaceId } from "@/lib/shop";
import type { Locale } from "@/lib/i18n/config";

export type NavKey = "home" | "shop" | "sports" | "fitness" | "running" | "training" | "hockey" | "cfl" | "nfl" | "lacrosse" | "handball" | "rugby" | "padel" | "pickleball" | "video" | "tips" | "brief" | "laughs" | "aleks" | "about";

export type Dictionary = {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  skip: string;
  brandRole: string;
  primaryNav: string;
  footerNav: string;
  familySites: string;
  legalNav: string;
  language: string;
  languageMenu: string;
  nav: Record<NavKey, string>;
  tab: Record<"shop" | "video" | "brief" | "aleks" | "laughs", string>;
  footerLine: string;
  amazonDisclosure: string;
  terms: string;
  privacy: string;
  copyright: string;
  opensNewTab: string;
  home: {
    title: string;
    description: string;
    kicker: string;
    heading: string;
    lede: string;
    shopCta: string;
    videoCta: string;
  };
  shop: {
    title: string;
    description: string;
    kicker: string;
    heading: string;
    lede: string;
    filterAria: string;
    filters: Record<ShopFilter, string>;
    categories: Record<Exclude<ShopFilter, "All" | "Women's">, string>;
    count: (shown: number, filterLabel: string | null) => string;
    ctaFor: (marketplaceHost: string) => string;
    ledeFor: (marketplaceHost: string) => string;
    countryLabel: string;
    countries: Record<ShopMarketplaceId, string>;
    youth: string;
    disclosureKicker: string;
    disclosureBefore: string;
    disclosureAnd: string;
    disclosureAfter: string;
  };
  notFound: {
    title: string;
    lede: string;
    back: string;
  };
};
