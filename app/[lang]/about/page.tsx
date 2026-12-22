import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutView } from "@/components/AboutView";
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
      title: dict.about.title,
      description: dict.about.description,
      path: `/${lang}/about/`,
      locale: lang,
      localizedPath: "/about",
    }),
    title: { absolute: dict.about.title },
  };
}

export default async function LocalizedAboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <AboutView locale={lang} />;
}
