import type { ShopCategory, ShopFilter, ShopMarketplaceId } from "@/lib/nikoShop";
import type { Locale } from "@/lib/i18n/config";

export type NavKey =
  | "home"
  | "tips"
  | "brief"
  | "bets"
  | "laughs"
  | "sports"
  | "shop"
  | "about";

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
  tab: Record<Exclude<NavKey, "sports" | "shop">, string>;
  footerLine: string;
  amazonDisclosure: string;
  terms: string;
  privacy: string;
  copyright: string;
  recruitLabel: string;
  copyEmail: string;
  copied: string;
  openGmail: string;
  opensNewTab: string;
  home: {
    title: string;
    description: string;
    jsonLdDescription: string;
    jsonLdJob: string;
    heroAltFence: string;
    heroAltPortrait: string;
    heroKicker: string;
    keeper: string;
    numberOne: string;
    clubs: string;
    onThisPage: string;
    highlightReel: string;
    accomplishments: string;
    forCoaches: string;
    jersey: string;
    goalkeeper: string;
    playerCard: string;
    sectionHighlights: string;
    sectionTeams: string;
    sectionAccomplishments: string;
    sectionStrengths: string;
    sectionCoaches: string;
    reelAria: string;
    reelCaption: string;
    coachAlt: string;
    coachLede: string;
    snapshotTitle: string;
    pillarsTitle: string;
    requestTitle: string;
    moreOnSite: string;
    tipsLink: string;
    briefLink: string;
    sportsLink: string;
    shopLink: string;
    aboutLink: string;
    stats: { label: string; value: string }[];
    teams: { side: string; name: string; detail: string }[];
    strengths: { title: string; note: string }[];
    snapshot: { label: string; value: string }[];
    pillars: { title: string; note: string }[];
    requests: string[];
  };
  about: {
    title: string;
    description: string;
    kicker: string;
    heading: string;
    bio: string[];
    reelBefore: string;
    reelLink: string;
    reelAfter: string;
    accomplishments: string;
  };
  shop: {
    title: string;
    description: string;
    kicker: string;
    heading: string;
    lede: string;
    filterAria: string;
    filters: Record<ShopFilter, string>;
    categories: Record<ShopCategory, string>;
    count: (shown: number, filterLabel: string | null) => string;
    approx: string;
    cta: string;
    ctaFor: (marketplaceHost: string) => string;
    ledeFor: (marketplaceHost: string) => string;
    countryLabel: string;
    countries: Record<ShopMarketplaceId, string>;
    youth: string;
    disclosureKicker: string;
    disclosureBefore: string;
    disclosureAnd: string;
    disclosureAfter: string;
    notes: Record<string, string>;
  };
  accomplishments: {
    seasonTitle: string;
    seasonLine: string;
    badgeAlt: string;
    badgeCaption: string;
    school: string;
    club: string;
    gold: string;
    silver: string;
    nationals: string;
    shootoutDetail: string;
  };
  notFound: {
    title: string;
    lede: string;
    back: string;
  };
};
