import soccerStories from "@/data/briefStories.json";
import betsStories from "@/data/betsStories.json";
import laughsStories from "@/data/laughsStories.json";

export type BriefLeague = "Premier League" | "MLS";
export type BriefSection = BriefLeague | "Bets" | "Laughs";

export type BriefStory = {
  author: string;
  date: string;
  league?: BriefLeague;
  section?: "Bets" | "Laughs";
  title: string;
  summary: string;
  body: string;
  source_url?: string;
  additional_sources?: string[];
  slug?: string;
};

export type PublishedStory = Omit<BriefStory, "section"> & {
  slug: string;
  section: BriefSection;
  href: string;
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Video pages and UK-only watch links stay off the site. A text article that
// loads for a reader in Canada can still be listed as a source.
const blockedSource =
  /(?:bbc\.(?:co\.uk|com)\/sport\/.*\/videos?(?:\/|$)|\/videos?(?:\/|$)|skysports\.com\/(?:watch|video)|youtube\.com|youtu\.be)/i;

export function storySlug(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[øØ]/g, "o")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatBriefDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const month = months[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

export function storyParagraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function sourceLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function visibleSources(story: Pick<BriefStory, "source_url" | "additional_sources">): string[] {
  const urls = [story.source_url, ...(story.additional_sources ?? [])].filter(
    (url): url is string => Boolean(url),
  );
  return urls.filter((url) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:") return false;
      return !blockedSource.test(parsed.href);
    } catch {
      return false;
    }
  });
}

function sectionOf(story: BriefStory): BriefSection {
  if (story.section === "Bets" || story.section === "Laughs") return story.section;
  if (story.league === "Premier League" || story.league === "MLS") return story.league;
  throw new Error(`Story is missing a section: ${story.title}`);
}

function hrefFor(section: BriefSection, slug: string): string {
  if (section === "Bets") return `/bets/${slug}`;
  if (section === "Laughs") return `/laughs/${slug}`;
  return `/brief/${slug}`;
}

const rawStories: BriefStory[] = [
  ...(soccerStories as BriefStory[]),
  ...(betsStories as BriefStory[]),
  ...(laughsStories as BriefStory[]),
];
const indexed = rawStories.map((story, index) => ({ story, index }));

export const briefStories: PublishedStory[] = indexed
  .sort((a, b) => b.story.date.localeCompare(a.story.date) || a.index - b.index)
  .map(({ story }) => {
    const section = sectionOf(story);
    const slug = story.slug ?? storySlug(story.title);
    return { ...story, section, slug, href: hrefFor(section, slug) };
  });

const slugs = new Set<string>();
for (const story of briefStories) {
  if (slugs.has(story.slug)) {
    throw new Error(`Duplicate brief slug: ${story.slug}`);
  }
  slugs.add(story.slug);
}

export function storiesIn(section: "soccer" | "Bets" | "Laughs"): PublishedStory[] {
  if (section === "soccer") {
    return briefStories.filter((story) => story.section === "Premier League" || story.section === "MLS");
  }
  return briefStories.filter((story) => story.section === section);
}

export function briefBySlug(slug: string): PublishedStory | undefined {
  return briefStories.find((story) => story.slug === slug);
}

export function sectionHome(section: BriefSection): string {
  if (section === "Bets") return "/bets";
  if (section === "Laughs") return "/laughs";
  return "/brief";
}
