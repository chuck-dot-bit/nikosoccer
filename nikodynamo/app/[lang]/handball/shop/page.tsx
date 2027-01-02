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
    title: "Handball Shop",
    description: "Handball goalkeeper padding, shorts, court shoes, balls, resin-free training balls, goals, and training aids.",
    path: `/${lang}/handball/shop`,
    localizedPath: "/handball/shop",
    locale: lang,
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <ShopView locale={lang} sport="handball" />;
}
