import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "NFL",
  description: "NFL training gear, footwork tools, and video slots on NikoDynamo.",
  path: "/nfl",
});

export default function NflPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="NFL"
        title="NFL"
        lede="Footwork, first-step speed, and the training kit that shows up on Sunday. Gear and tools for training and game day."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/shop/">
          <p className="kicker">Shop</p>
          <h2>Speed gear</h2>
          <p>Ladders, cones, and bags for backyard and field sessions.</p>
        </Link>
        <Link className="sport-card" href="/fantasy/">
          <p className="kicker">Fantasy</p>
          <h2>Free leagues</h2>
          <p>Lineup tools, tips, and free-league prep.</p>
        </Link>
        <Link className="sport-card" href="/video/">
          <p className="kicker">Video</p>
          <h2>Presenter slots</h2>
          <p>Avatar and Shorts placeholders for NFL training clips.</p>
        </Link>
      </div>
    </div>
  );
}
