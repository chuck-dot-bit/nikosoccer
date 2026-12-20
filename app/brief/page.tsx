import type { Metadata } from "next";
import { BriefList } from "@/components/BriefList";
import { PageHeader } from "@/components/PageHeader";
import { SectionTabs } from "@/components/SectionTabs";
import { formatBriefDate, storiesIn } from "@/lib/brief";

const description =
  "Premier League and MLS coverage from a goalkeeper's lens, plus Bets and Laughs, written by Niko Samchuck.";

export const metadata: Metadata = {
  title: "The Sharp Keeper",
  description,
  openGraph: {
    title: "The Sharp Keeper",
    description,
  },
};

export default function BriefPage() {
  const stories = storiesIn("soccer").map((story) => ({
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
        title="The Sharp Keeper"
        lede="Premier League and MLS coverage from a goalkeeper's lens · By Niko Samchuck"
      />
      <SectionTabs current="/brief" />
      <BriefList stories={stories} filterLeagues />
    </div>
  );
}
