import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { formatArticleDate, getArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Goalkeeper tips",
  description: "Starter notes on the set position, diving, and distribution. General goalkeeper training.",
  path: "/tips",
});

export default function TipsPage() {
  const articles = getArticles();

  return (
    <div className="wrap page">
      <PageHeader
        kicker="Training"
        title="Goalkeeper tips"
        lede="General notes on the set position, diving, and distribution. Training ideas for keepers."
      />
      <div className="tip-list">
        {articles.map((article) => (
          <Link key={article.slug} href={`/tips/${article.slug}`} className="tip-card">
            <span className="kicker">{String(article.order).padStart(2, "0")}</span>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <p className="meta">
              {article.minutes} min read · {formatArticleDate(article.date)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
