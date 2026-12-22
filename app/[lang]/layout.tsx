import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { RootDocument } from "@/components/RootDocument";
import { getDictionary } from "@/lib/i18n";
import { isPrefixedLocale, prefixedLocales } from "@/lib/i18n/config";
import { ogImage, siteName, siteUrl } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0d0d0f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) return {};
  const dict = getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.home.title,
      template: "%s · Niko",
    },
    description: dict.home.description,
    applicationName: "nikosoccer",
    authors: [{ name: "Niko" }],
    creator: "Niko",
    robots: { index: true, follow: true },
    openGraph: {
      siteName,
      locale: dict.ogLocale,
      type: "website",
      images: [ogImage],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <RootDocument locale={lang}>{children}</RootDocument>;
}
