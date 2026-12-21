export const nav = [
  { href: "/", label: "Home", tab: "Home", icon: "home" },
  { href: "/tips", label: "Tips", tab: "Tips", icon: "tips" },
  { href: "/brief", label: "Sharp Keeper", tab: "Keeper", icon: "news" },
  { href: "/bets", label: "Bets", tab: "Bets", icon: "bets" },
  { href: "/laughs", label: "Laughs", tab: "Laughs", icon: "laughs" },
  { href: "/sports-management", label: "Sports Management", tab: "Sports", icon: "business" },
  { href: "/shop", label: "Niko Shop", tab: "Niko Shop", icon: "shop" },
  { href: "/about", label: "About", tab: "About", icon: "about" },
] as const;

export const tabNav = nav.filter((item) => item.href !== "/sports-management" && item.href !== "/shop");

export type NavIcon = (typeof nav)[number]["icon"];

export const teams = [
  {
    side: "School",
    name: "Sir Charles Tupper Secondary, Vancouver BC",
    detail: "Sir Charles Tupper Tigers",
  },
  {
    side: "Club",
    name: "ICSF Columbus Roma",
    detail: "Vancouver, BC",
  },
] as const;

export const clubSeason = {
  title: "2026–27 ICSF Columbus Roma",
  line: "1st place at Winter Break · 17-team table",
} as const;

export const recruitingEmail = "nikostef2025@gmail.com";
export const recruitingLabel = "Scholarship Recruiting Inquiries";
export const recruitingMailto =
  "mailto:nikostef2025@gmail.com?subject=Scholarship%20Recruiting%20Inquiry%20%E2%80%94%20Niko%20Samchuck";
export const recruitingGmail =
  "https://mail.google.com/mail/?view=cm&to=nikostef2025@gmail.com&su=Scholarship%20Recruiting%20Inquiry%20%E2%80%94%20Niko%20Samchuck";

export const playerStats = [
  { label: "Class of", value: "2027" },
  { label: "Height", value: "6′1″ / 185 cm" },
  { label: "School", value: "Sir Charles Tupper Secondary, Vancouver BC" },
  { label: "Club", value: "ICSF Columbus Roma" },
  { label: "2026–27", value: "1st place at Winter Break · 17-team table" },
  { label: "Contact", value: recruitingLabel },
] as const;

export type Accomplishment = {
  year: string;
  side: "School" | "Club";
  title: string;
  mark?: "Gold Medal" | "Silver Medal" | "Nationals";
  team?: string;
  detail?: string;
};

export const accomplishments: Accomplishment[] = [
  {
    year: "2026",
    side: "School",
    title: "BCSS 3A Senior Boys Provincials",
    mark: "Gold Medal",
    team: "Sir Charles Tupper Tigers",
  },
  {
    year: "2026",
    side: "School",
    title: "Sea to Sky",
    mark: "Gold Medal",
    team: "Sir Charles Tupper Tigers",
  },
  {
    year: "2026",
    side: "School",
    title: "VSSAA Vancouver City Senior Boys Tier 1",
    mark: "Gold Medal",
    team: "Sir Charles Tupper Tigers",
  },
  {
    year: "2026",
    side: "Club",
    title: "Canada Soccer U-17 Cup",
    mark: "Nationals",
    team: "ICSF Columbus Roma",
    detail: "St. John's, NL — shootout penalty save",
  },
  {
    year: "2026",
    side: "Club",
    title: "BC U17 Coastal Cup",
    mark: "Gold Medal",
    team: "ICSF Columbus Roma",
  },
  {
    year: "2026",
    side: "Club",
    title: "BC U17 Boys Provincial A-Cup",
    mark: "Gold Medal",
    team: "ICSF Columbus Roma",
  },
  {
    year: "2025",
    side: "Club",
    title: "BC U16 Coastal Cup",
    mark: "Gold Medal",
    team: "ICSF Columbus Roma",
  },
  {
    year: "2025",
    side: "Club",
    title: "BC U16 Provincial A-Cup",
    mark: "Silver Medal",
    team: "ICSF Columbus Roma",
  },
];

export const strengths = [
  { title: "Shot-stopping", note: "The first job." },
  { title: "1v1s and penalties", note: "When the chance is one touch." },
  {
    title: "Accurate distribution",
    note: "Composed with feet, accurate punts, goal kicks, and quick counter-attacking throws.",
  },
  {
    title: "Wall set-up & communication",
    note: "Organizes set-piece walls and commands the back line loudly and early.",
  },
  {
    title: "Aerial & box command",
    note: "Claims crosses and corners at their highest point with clean handling.",
  },
] as const;

export const bio = [
  "Niko Samchuck is a goalkeeper and a Class of 2027 senior at Sir Charles Tupper Secondary, Vancouver BC. He plays for the Sir Charles Tupper Tigers and for the club side ICSF Columbus Roma.",
  "He has been a goalkeeper since he was 8. He is 6′1″ / 185 cm.",
  "The parts of his game he leans on are shot-stopping, one-v-ones and penalties, and accurate distribution with punts, goal kicks, and throws. He organizes set-piece walls, commands the back line early, and claims crosses at their highest point.",
  "Niko holds his D to a high standard and has huge gratitude for their performance along his continuing journey.",
] as const;

export const siteDescription =
  "Niko Samchuck is a Class of 2027 goalkeeper from Vancouver, BC. Highlight reel, teams, and accomplishments for college coaches, plus goalkeeper training notes.";
