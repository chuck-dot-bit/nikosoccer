import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryArticle } from "@/components/StoryArticle";
import { briefBySlug, storiesIn } from "@/lib/brief";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return storiesIn("Laughs").map((story) => ({ slug: story.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const story = briefBySlug(slug);
  if (!story || story.section !== "Laughs") return { title: "Laughs" };
  return pageMeta({
    title: story.title,
    description: story.summary,
    path: story.href,
    type: "article",
  });
}

export default async function LaughsStoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const story = briefBySlug(slug);
  if (!story || story.section !== "Laughs") notFound();
  return <StoryArticle story={story} />;
}
