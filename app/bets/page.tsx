import type { Metadata } from "next";
import { BriefList } from "@/components/BriefList";
import { PageHeader } from "@/components/PageHeader";
import { SectionTabs } from "@/components/SectionTabs";
import { formatBriefDate, storiesIn } from "@/lib/brief";

const description =
  "Odds, sportsbook economics, and the math behind a ticket, written by Niko Samchuck for The Sharp Keeper.";

export const metadata: Metadata = {
  title: "Bets",
  description,
  openGraph: {
    title: "Bets · The Sharp Keeper",
    description,
  },
};

export default function BetsPage() {
  const stories = storiesIn("Bets").map((story) => ({
    slug: story.slug,
    href: story.href,
    date: story.date,
    dateLabel: formatBriefDate(story.date),
    section: story.section,
    title: story.title,
    summary: story.summary,
    author: story.author,
  }));

  return (
    <div className="wrap page">
      <PageHeader
        kicker="The Sharp Keeper"
        title="Bets"
        lede="Money, odds, and the house edge. Sports betting is for adults where it is legal. · By Niko Samchuck"
      />
      <SectionTabs current="/bets" />
      <BriefList stories={stories} />
    </div>
  );
}
