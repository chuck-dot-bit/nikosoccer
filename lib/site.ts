export const nav = [
  { href: "/", label: "Home", tab: "Home", icon: "home" },
  { href: "/tips", label: "Tips", tab: "Tips", icon: "tips" },
  { href: "/brief", label: "Sharp Keeper", tab: "Keeper", icon: "news" },
  { href: "/laughs", label: "Laughs", tab: "Laughs", icon: "laughs" },
  { href: "/sports-management", label: "Sports Management", tab: "Sports", icon: "business" },
  { href: "/about", label: "About", tab: "About", icon: "about" },
] as const;

export const tabNav = nav.filter((item) => item.href !== "/sports-management");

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
  "mailto:nikostef2025@gmail.com?subject=Recruiting%20Inquiry%20%E2%80%94%20Niko%20%28Class%20of%202027%20GK%29";
export const recruitingGmail =
  "https://mail.google.com/mail/?view=cm&to=nikostef2025@gmail.com&su=Recruiting%20Inquiry%20%E2%80%94%20Niko%20%28Class%20of%202027%20GK%29";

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
  yearKey?: "fall2026";
  side: "School" | "Club" | "Community" | "Officiating";
  title: string;
  titleKey?: "u10Keepers" | "entryReferee";
  mark?: "Gold Medal" | "Silver Medal" | "Nationals";
  team?: string;
  detail?: string;
  detailKey?: "volunteer" | "referee";
};

export const accomplishments: Accomplishment[] = [
  {
    year: "2026 (Fall)",
    yearKey: "fall2026",
    side: "Community",
    title: "ICSF U10 Academy Keepers",
    titleKey: "u10Keepers",
    detailKey: "volunteer",
  },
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
  {
    year: "2024",
    side: "Officiating",
    title: "BC Soccer / Canada Soccer Entry Level Referee",
    titleKey: "entryReferee",
    detailKey: "referee",
  },
];

export const coachSnapshot = [
  { label: "Class of", value: "2027" },
  { label: "Position", value: "Goalkeeper (#1)" },
  { label: "Height", value: "6′1″ / 185 cm" },
  { label: "Base", value: "Vancouver, BC, Canada" },
  {
    label: "Club",
    value:
      "ICSF Columbus Roma · 2026–27, 1st place at winter break, 17-team table · 2026 Canada Soccer U-17 Nationals",
  },
  { label: "High school", value: "Sir Charles Tupper Tigers" },
  { label: "Recruiting targets", value: "North America — U SPORTS, NCAA & NAIA" },
] as const;

export const coachPillars = [
  {
    title: "Shot-Stopping & Angle Management",
    note: "Reaction saves, clean handling — catching or redirecting into safe zones — sharp lateral footwork, and 1v1 timing. Proven in high-stakes moments, including the 2026 Canada Soccer U-17 Nationals penalty shootout.",
  },
  {
    title: "Distribution & Transition Range",
    note: "Composure with both feet under pressure for short build-up, paired with purposeful, accurate goal kicks that find teammates cleanly and keep possession rather than giving the ball away on hopeful long balls. Quick throws still turn saves into immediate counterattacks.",
  },
  {
    title: "Box Command & Wall Organization",
    note: "Vocal leadership across all three thirds, disciplined wall set-up and communication on set pieces, and decisive timing on crosses and corners.",
  },
  {
    title: "90-Minute Concentration & Reset",
    note: "Staying switched on through quiet stretches, resetting immediately after difficult sequences, and managing match tempo whether protecting a lead or chasing a game.",
  },
  {
    title: "Big-Match Pedigree & Coachability",
    note: "Tested in provincial and national tournament play while competing at the same time for top club and varsity high school sides.",
  },
] as const;

export const coachRequests = [
  "Full 90-minute unedited Veo match film, so coaches can evaluate positioning during quiet periods, communication, and second-half adjustments.",
  "Academic transcripts and Class of 2027 eligibility details.",
  "Club and varsity coach references.",
  "2027 match and showcase schedule.",
] as const;

export const strengths = [
  { title: "Shot-stopping", note: "The first job." },
  { title: "1v1s and penalties", note: "When the chance is one touch." },
  {
    title: "Purposeful, accurate goal kicks",
    note: "Targets teammates with intent to retain possession and launch attacks, rather than surrendering the ball with aimless long balls.",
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
  "Niko is a goalkeeper and a Class of 2027 senior at Sir Charles Tupper Secondary, Vancouver BC. He plays for the Sir Charles Tupper Tigers and for the club side ICSF Columbus Roma.",
  "He has been a goalkeeper since he was 8. He is 6′1″ / 185 cm.",
  "The parts of his game he leans on are shot-stopping, one-v-ones and penalties, and purposeful, accurate goal kicks that find teammates and keep possession, along with punts and throws. He organizes set-piece walls, commands the back line early, and claims crosses at their highest point.",
  "Niko holds his D to a high standard and has huge gratitude for their performance along his continuing journey.",
] as const;

export const siteDescription =
  "Niko is a Class of 2027 goalkeeper from Vancouver, BC. Highlight reel, teams, and accomplishments for college coaches, plus goalkeeper training notes.";
