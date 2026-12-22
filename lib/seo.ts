import type { Metadata } from "next";
import {
  canonicalFor,
  hreflangLanguages,
  ogLocale,
  type Locale,
  type LocalizedCorePath,
} from "@/lib/i18n/config";

export const siteUrl = "https://nikosoccer.football";
export const siteName = "nikosoccer";
export const ogImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Niko, goalkeeper, Class of 2027",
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
