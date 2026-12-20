import type { Metadata } from "next";
import { BriefList } from "@/components/BriefList";
import { PageHeader } from "@/components/PageHeader";
import { SectionTabs } from "@/components/SectionTabs";
import { formatBriefDate, storiesIn } from "@/lib/brief";

const description =
  "Sportsbook jingles, goalkeeper howlers, and the viral moments that made the week funnier, written by Niko Samchuck.";

export const metadata: Metadata = {
  title: "Laughs",
  description,
  openGraph: {
    title: "Laughs · The Sharp Keeper",
    description,
  },
};

export default function LaughsPage() {
  const stories = storiesIn("Laughs").map((story) => ({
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
        title="Laughs"
        lede="Jingles, howlers, and the clips fans could not stop sending around. · By Niko Samchuck"
      />
      <SectionTabs current="/laughs" />
      <BriefList stories={stories} />
    </div>
  );
}
