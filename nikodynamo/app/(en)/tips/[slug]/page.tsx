import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { Markdown } from "@/components/Markdown";
import { applyMarkdownAffiliateLinks, articleHasAffiliateLinks } from "@/lib/amazonAffiliate";
import { formatArticleDate, getArticle, getArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Tip" };
  return pageMeta({
    title: article.title,
    description: article.description,
    path: `/tips/${article.slug}`,
    type: "article",
  });
}

export default async function TipPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = getArticles().filter((item) => item.slug !== article.slug);
  const articlePath = `/tips/${article.slug}`;
  const hasAffiliateLinks = articleHasAffiliateLinks(articlePath);
  const content = hasAffiliateLinks
    ? applyMarkdownAffiliateLinks(articlePath, article.content)
    : article.content;

  return (
    <div className="wrap page">
      <article>
        <header className="page-head">
          <p className="kicker">
            <Link href="/tips">Goalkeeper tips</Link>
          </p>
          <h1>{article.title}</h1>
          <p className="lede">{article.description}</p>
          <p className="meta">
            {article.minutes} min read · {formatArticleDate(article.date)}
          </p>
          {hasAffiliateLinks ? <AffiliateDisclosure /> : null}
        </header>
        <Markdown content={content} />
      </article>
      {others.length > 0 ? (
        <aside className="more-tips">
          <h2 className="section-title">More tips</h2>
          <div className="tip-list">
            {others.map((item) => (
              <Link key={item.slug} href={`/tips/${item.slug}`} className="tip-card">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
