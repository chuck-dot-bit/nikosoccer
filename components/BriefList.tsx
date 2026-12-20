"use client";

import Link from "next/link";
import { useState } from "react";

export type BriefCard = {
  slug: string;
  href: string;
  date: string;
  dateLabel: string;
  section: "Premier League" | "MLS" | "Bets" | "Laughs";
  title: string;
  summary: string;
  author: string;
};

const filters = ["All", "Premier League", "MLS"] as const;

function badgeClass(section: BriefCard["section"]): string {
  if (section === "MLS") return "league-badge mls";
  if (section === "Bets") return "league-badge bets";
  if (section === "Laughs") return "league-badge laughs";
  return "league-badge";
}

export function BriefList({ stories, filterLeagues = false }: { stories: BriefCard[]; filterLeagues?: boolean }) {
  const [league, setLeague] = useState<(typeof filters)[number]>("All");
  const shown =
    !filterLeagues || league === "All" ? stories : stories.filter((story) => story.section === league);

  return (
    <>
      {filterLeagues ? (
        <div className="brief-filters" role="group" aria-label="Filter by league">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={league === item} onClick={() => setLeague(item)}>
              {item}
            </button>
          ))}
        </div>
      ) : null}
      {shown.length === 0 ? (
        <p className="quiet">No stories in this section yet.</p>
      ) : (
        <ul className="brief-grid">
          {shown.map((story) => (
            <li key={story.slug}>
              <Link className="brief-card" href={story.href}>
                <p className="brief-meta">
                  <time dateTime={story.date}>{story.dateLabel}</time>
                  <span className={badgeClass(story.section)}>{story.section}</span>
                </p>
                <h2>{story.title}</h2>
                <p>{story.summary}</p>
                <p className="byline">{story.author}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
