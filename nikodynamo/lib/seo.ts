import type { Metadata } from "next";
import {
  canonicalFor,
  hreflangLanguages,
  ogLocale,
  type Locale,
  type LocalizedCorePath,
} from "@/lib/i18n/config";

export const siteUrl = "https://nikodynamo.com";
export const siteName = "NikoDynamo";
export const siteDescription =
  "NikoDynamo is a family-run, gear-first sports brand for football, goalkeeping, hockey, NFL, and fantasy. Shop, training notes, The Sharp Keeper, and video.";
export const ogImage = {
  url: "/og.svg",
  width: 1200,
  height: 630,
  alt: "NikoDynamo — gear, training, and sport",
} as const;

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  locale = "en",
  localizedPath,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  locale?: Locale;
  localizedPath?: LocalizedCorePath;
}): Metadata {
  const canonical = localizedPath ? canonicalFor(locale, localizedPath) : path;
  const languages = localizedPath ? hreflangLanguages(localizedPath) : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type,
      siteName,
      locale: ogLocale[locale],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
