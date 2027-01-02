import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/ShopView";
import { aleksShopCopy } from "@/lib/aleksShopCopy";
import { isPrefixedLocale, prefixedLocales } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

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
  const copy = aleksShopCopy(lang);
  return pageMeta({
    title: copy.title,
    description: copy.description,
    path: `/${lang}/aleks/shop/`,
    locale: lang,
    localizedPath: "/aleks/shop",
  });
}

export default async function LocalizedAleksShopPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <ShopView locale={lang} audience="aleks" />;
}
