import Link from "next/link";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { AffiliateText } from "@/components/AffiliateText";
import { articleHasAffiliateLinks, assertPlacementsPresent } from "@/lib/amazonAffiliate";
import {
  formatBriefDate,
  sectionHome,
  sourceLabel,
  storyParagraphs,
  visibleSources,
  type PublishedStory,
} from "@/lib/brief";

function badgeClass(section: PublishedStory["section"]): string {
  if (section === "MLS") return "league-badge mls";
  if (section === "Bets") return "league-badge bets";
  if (section === "Laughs") return "league-badge laughs";
  return "league-badge";
}

export function StoryArticle({ story }: { story: PublishedStory }) {
  const paragraphs = storyParagraphs(story.body);
  const sources = visibleSources(story);
  const home = sectionHome(story.section);
  const homeLabel = story.section === "Bets" || story.section === "Laughs" ? story.section : "The Sharp Keeper";
  const isSoccerBrief = story.section === "Premier League" || story.section === "MLS";
  const articlePath = isSoccerBrief ? `/brief/${story.slug}` : story.href;
  const hasAffiliateLinks = isSoccerBrief && articleHasAffiliateLinks(articlePath);
  if (hasAffiliateLinks) assertPlacementsPresent(articlePath, story.body);

  return (
    <div className="wrap page">
      <article className="brief-article">
        <p className="kicker">
          <Link href={home}>{homeLabel}</Link>
        </p>
        <p className="brief-meta">
          <time dateTime={story.date}>{formatBriefDate(story.date)}</time>
          <span className={badgeClass(story.section)}>{story.section}</span>
          <span>{story.author}</span>
        </p>
        <h1>{story.title}</h1>
        <p className="lede">{story.summary}</p>
        {hasAffiliateLinks ? <AffiliateDisclosure /> : null}
        <div className="prose brief-prose">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>
              {hasAffiliateLinks ? <AffiliateText path={articlePath} text={paragraph} /> : paragraph}
            </p>
          ))}
        </div>
        {sources.length > 0 ? (
          <aside className="disclosure">
            <p className="kicker">Sources</p>
            <p>The full story is on this page. These links go to the original reports.</p>
            <ul className="source-list">
              {sources.map((url) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {sourceLabel(url)}
                    <span className="sr"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </article>
    </div>
  );
}
