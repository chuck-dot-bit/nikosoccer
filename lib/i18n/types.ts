import type { Locale } from "@/lib/i18n/config";

export type NavKey =
  | "home"
  | "tips"
  | "brief"
  | "laughs"
  | "sports"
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
  tab: Record<Exclude<NavKey, "sports">, string>;
  footerLine: string;
  terms: string;
  privacy: string;
  copyright: string;
  recruitLabel: string;
  copyEmail: string;
  copied: string;
  openGmail: string;
  opensNewTab: string;
  scholarshipQuote: string;
  scholarshipAttr: string;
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
  accomplishments: {
    intro: string;
    seasonTitle: string;
    seasonLine: string;
    badgeAlt: string;
    badgeCaption: string;
    school: string;
    club: string;
    community: string;
    officiating: string;
    gold: string;
    silver: string;
    nationals: string;
    shootoutDetail: string;
    fall2026: string;
    u10Keepers: string;
    volunteerDetail: string;
    entryReferee: string;
    refereeDetail: string;
  };
  notFound: {
    title: string;
    lede: string;
    back: string;
  };
};
