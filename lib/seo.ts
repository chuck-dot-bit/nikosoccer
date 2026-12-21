import type { Metadata } from "next";

export const siteUrl = "https://nikosoccer.football";
export const siteName = "nikosoccer";
export const ogImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Niko Samchuck, goalkeeper, Class of 2027",
} as const;

export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName,
      locale: "en_CA",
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
