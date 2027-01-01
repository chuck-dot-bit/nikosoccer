import type { Metadata } from "next";
import { BriefList } from "@/components/BriefList";
import { PageHeader } from "@/components/PageHeader";
import { SectionTabs } from "@/components/SectionTabs";
import { formatBriefDate, storiesIn } from "@/lib/brief";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Laughs",
  description: "Goalkeeper howlers and the viral moments that made the week funnier.",
  path: "/laughs",
});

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
        lede="Howlers, stuck scoreboards, and the clips fans could not stop sending around."
      />
      <SectionTabs current="/laughs" />
      <BriefList stories={stories} />
    </div>
  );
}
