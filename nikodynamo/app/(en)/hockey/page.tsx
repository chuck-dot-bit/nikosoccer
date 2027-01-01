import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hockey",
  description: "Hockey and NHL coverage on NikoDynamo: training gear, laughs, and video slots.",
  path: "/hockey",
});

export default function HockeyPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Hockey"
        title="Hockey and NHL"
        lede="Ice time, crease work, and the gear that survives a full season. Laughs and video sit beside the shop."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/shop/">
          <p className="kicker">Shop</p>
          <h2>Training gear</h2>
          <p>Agility ladders, cones, and bags that travel from the rink to the pitch.</p>
        </Link>
        <Link className="sport-card" href="/laughs/the-sharks-scoreboard-got-stuck-and-the-arena-started-doing-bits/">
          <p className="kicker">Laughs</p>
          <h2>Scoreboard bits</h2>
          <p>When the rink board jammed and the arena started doing crowd bits.</p>
        </Link>
        <Link className="sport-card" href="/video/">
          <p className="kicker">Video</p>
          <h2>Shorts slots</h2>
          <p>Placeholder cards for hockey Shorts and presenter clips.</p>
        </Link>
      </div>
    </div>
  );
}
