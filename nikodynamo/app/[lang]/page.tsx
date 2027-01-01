import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isPrefixedLocale, localizedHref, prefixedLocales } from "@/lib/i18n/config";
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
  return pageMeta({
    title: dict.home.title,
    description: dict.home.description,
    path: `/${lang}/`,
    locale: lang,
    localizedPath: "/",
  });
}

export default async function LocalizedHomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="hero">
      <div className="wrap">
        <p className="hero-kicker">{dict.home.kicker}</p>
        <h1>{dict.home.heading}</h1>
        <p className="lede">{dict.home.lede}</p>
        <div className="hero-ctas">
          <Link className="cta" href={localizedHref(lang, "/shop")}>
            {dict.home.shopCta}
          </Link>
          <Link className="cta ghost" href="/video/">
            {dict.home.videoCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
