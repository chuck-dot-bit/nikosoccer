import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/ShopView";
import { isPrefixedLocale, prefixedLocales } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) return {};
  return pageMeta({
    title: "AleksDynamo Pickleball Shop",
    description: "Paddles, balls, and court shoes for club and backyard play.",
    path: `/${lang}/aleks/pickleball/shop`,
    localizedPath: "/aleks/pickleball/shop",
    locale: lang,
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <ShopView locale={lang} audience="aleks" sport="pickleball" />;
}
