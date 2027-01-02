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
    title: "AleksDynamo Handball Shop",
    description: "Women's and unisex handball shoes, resin-free balls, protective shorts, and training aids.",
    path: `/${lang}/aleks/handball/shop`,
    localizedPath: "/aleks/handball/shop",
    locale: lang,
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <ShopView locale={lang} audience="aleks" sport="handball" />;
}
