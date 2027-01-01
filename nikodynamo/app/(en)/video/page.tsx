import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { VideoGrid } from "@/components/VideoGrid";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Video",
  description: "YouTube Shorts and AI avatar presenter slots for NikoDynamo. Placeholders until the clips are published.",
  path: "/video",
});

export default function VideoPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Watch"
        title="Video and Shorts"
        lede="Vertical Shorts and presenter videos live here. Each card is an embed slot ready for a published clip."
      />
      <h2 className="section-title">YouTube Shorts</h2>
      <VideoGrid kind="short" />
      <h2 className="section-title">Avatar presenters</h2>
      <VideoGrid kind="avatar" />
    </div>
  );
}
