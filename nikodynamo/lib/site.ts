export const nav = [
  { href: "/shop", label: "Shop", tab: "Shop", icon: "shop" },
  { href: "/video", label: "Video", tab: "Video", icon: "video" },
  { href: "/tips", label: "Tips", tab: "Tips", icon: "tips" },
  { href: "/brief", label: "Sharp Keeper", tab: "Keeper", icon: "news" },
  { href: "/laughs", label: "Laughs", tab: "Laughs", icon: "laughs" },
  { href: "/aleks", label: "AleksDynamo", tab: "Aleks", icon: "aleks" },
  { href: "/about", label: "About", tab: "About", icon: "about" },
] as const;

export const tabNav = [
  { href: "/shop", label: "Shop", tab: "Shop", icon: "shop" },
  { href: "/video", label: "Video", tab: "Video", icon: "video" },
  { href: "/brief", label: "Sharp Keeper", tab: "Keeper", icon: "news" },
  { href: "/aleks", label: "AleksDynamo", tab: "Aleks", icon: "aleks" },
  { href: "/laughs", label: "Laughs", tab: "Laughs", icon: "laughs" },
] as const;

export type NavIcon = (typeof nav)[number]["icon"] | (typeof tabNav)[number]["icon"];

export const sportsNav = [
  { href: "/football", label: "Football" },
  { href: "/hockey", label: "Hockey" },
  { href: "/nfl", label: "NFL" },
  { href: "/fantasy", label: "Fantasy" },
] as const;

export const familySites = [
  { name: "SamchuckRisk", href: "https://samchuckrisk.com" },
  { name: "Moonbank", href: "https://moonbank.capital" },
  { name: "BreachStance", href: "https://breachstance.com" },
  { name: "Exhibit Cre8ive", href: "https://exhibitcre8ive.com" },
  { name: "NikoSoccer", href: "https://nikosoccer.football" },
  { name: "NikoDynamo", href: "https://nikodynamo.com" },
] as const;

export const operatorName = "Steve Samchuck";
export const operatorLocation = "Canada";
