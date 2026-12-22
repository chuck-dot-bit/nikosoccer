import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { storiesIn } from "@/lib/brief";
import { prefixedLocales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function latest(dates: string[], fallback = "2026-12-21"): string {
  return dates.slice().sort().at(-1) ?? fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const brief = storiesIn("soccer");
  const bets = storiesIn("Bets");
  const laughs = storiesIn("Laughs");
  const tips = getArticles();
  const siteUpdated = "2026-12-22";

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: siteUpdated },
    { url: `${siteUrl}/brief`, lastModified: latest(brief.map((story) => story.date)) },
    { url: `${siteUrl}/bets`, lastModified: latest(bets.map((story) => story.date)) },
    { url: `${siteUrl}/laughs`, lastModified: latest(laughs.map((story) => story.date)) },
    { url: `${siteUrl}/terms`, lastModified: siteUpdated },
    { url: `${siteUrl}/privacy`, lastModified: siteUpdated },
    { url: `${siteUrl}/about`, lastModified: siteUpdated },
    { url: `${siteUrl}/tips`, lastModified: latest(tips.map((article) => article.date), siteUpdated) },
    { url: `${siteUrl}/shop`, lastModified: siteUpdated },
    { url: `${siteUrl}/sports-management`, lastModified: siteUpdated },
  ];

  const localized = prefixedLocales.flatMap((lang) => [
    { url: `${siteUrl}/${lang}/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/about/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/shop/`, lastModified: siteUpdated },
  ]);

  const stories = [...brief, ...bets, ...laughs].map((story) => ({
    url: `${siteUrl}${story.href}`,
    lastModified: story.date,
  }));

  const tipPages = tips.map((article) => ({
    url: `${siteUrl}/tips/${article.slug}`,
    lastModified: article.date,
  }));

  return [...pages, ...localized, ...stories, ...tipPages];
}
