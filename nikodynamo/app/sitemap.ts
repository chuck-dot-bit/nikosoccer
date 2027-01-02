import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { storiesIn } from "@/lib/brief";
import { prefixedLocales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function latest(dates: string[], fallback = "2027-01-01"): string {
  return dates.slice().sort().at(-1) ?? fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const brief = storiesIn("soccer");
  const laughs = storiesIn("Laughs");
  const tips = getArticles();
  const siteUpdated = "2027-01-01";

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: siteUpdated },
    { url: `${siteUrl}/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/video/`, lastModified: siteUpdated },
    { url: `${siteUrl}/tips/`, lastModified: latest(tips.map((article) => article.date), siteUpdated) },
    { url: `${siteUrl}/brief/`, lastModified: latest(brief.map((story) => story.date)) },
    { url: `${siteUrl}/laughs/`, lastModified: latest(laughs.map((story) => story.date)) },
    { url: `${siteUrl}/football/`, lastModified: siteUpdated },
    { url: `${siteUrl}/hockey/`, lastModified: siteUpdated },
    { url: `${siteUrl}/hockey/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/cfl/`, lastModified: siteUpdated },
    { url: `${siteUrl}/cfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/nfl/`, lastModified: siteUpdated },
    { url: `${siteUrl}/nfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/lacrosse/`, lastModified: siteUpdated },
    { url: `${siteUrl}/lacrosse/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/handball/`, lastModified: siteUpdated },
    { url: `${siteUrl}/handball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/rugby/`, lastModified: siteUpdated },
    { url: `${siteUrl}/rugby/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/padel/`, lastModified: siteUpdated },
    { url: `${siteUrl}/padel/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/pickleball/`, lastModified: siteUpdated },
    { url: `${siteUrl}/pickleball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/training/`, lastModified: siteUpdated },
    { url: `${siteUrl}/training/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/fitness/`, lastModified: siteUpdated },
    { url: `${siteUrl}/fitness/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/running/`, lastModified: siteUpdated },
    { url: `${siteUrl}/running/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/sports/`, lastModified: siteUpdated },
    { url: `${siteUrl}/fantasy/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/hockey/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/hockey/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/cfl/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/cfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/nfl/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/nfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/lacrosse/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/lacrosse/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/handball/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/handball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/rugby/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/rugby/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/padel/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/padel/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/pickleball/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/pickleball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/training/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/training/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/fitness/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/fitness/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/running/`, lastModified: siteUpdated },
    { url: `${siteUrl}/aleks/running/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/about/`, lastModified: siteUpdated },
    { url: `${siteUrl}/terms/`, lastModified: siteUpdated },
    { url: `${siteUrl}/privacy/`, lastModified: siteUpdated },
    { url: `${siteUrl}/news/`, lastModified: siteUpdated },
  ];

  const localized = prefixedLocales.flatMap((lang) => [
    { url: `${siteUrl}/${lang}/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/hockey/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/cfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/nfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/hockey/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/cfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/nfl/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/lacrosse/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/lacrosse/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/handball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/handball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/rugby/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/rugby/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/padel/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/padel/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/pickleball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/pickleball/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/training/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/training/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/fitness/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/fitness/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/running/shop/`, lastModified: siteUpdated },
    { url: `${siteUrl}/${lang}/aleks/running/shop/`, lastModified: siteUpdated },
  ]);

  const stories = [...brief, ...laughs].map((story) => ({
    url: `${siteUrl}${story.href}/`,
    lastModified: story.date,
  }));

  const tipPages = tips.map((article) => ({
    url: `${siteUrl}/tips/${article.slug}/`,
    lastModified: article.date,
  }));

  return [...pages, ...localized, ...stories, ...tipPages];
}
