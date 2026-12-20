import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { formatArticleDate, getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Goalkeeper tips",
  description:
    "Starter notes on the set position, diving, and distribution. General goalkeeper training, not a scouting report.",
  openGraph: {
    title: "Goalkeeper tips",
    description:
      "Starter notes on the set position, diving, and distribution. General goalkeeper training, not a scouting report.",
  },
};

export default function TipsPage() {
  const articles = getArticles();

  return (
    <div className="wrap page">
      <PageHeader
        kicker="Training"
        title="Goalkeeper tips"
        lede="General notes on the set position, diving, and distribution. They are training ideas for keepers, not a report on one player."
      />
      {articles.length === 0 ? (
        <p className="quiet">No tips yet. Add a Markdown file in content/tips and it will show up here.</p>
      ) : (
        <div className="tip-list">
          {articles.map((article) => (
            <Link key={article.slug} href={`/tips/${article.slug}`} className="tip-card">
              <span className="idx" aria-hidden="true">
                {String(article.order).padStart(2, "0")}
              </span>
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              <p className="meta">
                {article.minutes} min read · {formatArticleDate(article.date)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
