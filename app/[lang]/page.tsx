import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/HomeView";
import { getDictionary } from "@/lib/i18n";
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
  const dict = getDictionary(lang);
  return {
    ...pageMeta({
      title: dict.home.title,
      description: dict.home.description,
      path: `/${lang}/`,
      locale: lang,
      localizedPath: "/",
    }),
    title: { absolute: dict.home.title },
  };
}

export default async function LocalizedHomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <HomeView locale={lang} />;
}
