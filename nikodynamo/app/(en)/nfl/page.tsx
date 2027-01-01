import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "NFL",
  description: "NFL football gear on NikoDynamo: footballs, receiver gloves, training equipment, protective gear, and jerseys.",
  path: "/nfl",
});

export default function NflPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="NFL"
        title="NFL football"
        lede="Footballs, receiver gloves, agility gear, pads, and football jerseys. League names describe the gear category only."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/nfl/shop/">
          <p className="kicker">Shop</p>
          <h2>NFL gear</h2>
          <p>Game balls, gloves, training equipment, and protective gear with Canada and US listings.</p>
        </Link>
        <Link className="sport-card" href="/aleks/nfl/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s NFL football</h2>
          <p>Women&apos;s-fit gloves, training gear, and women&apos;s football apparel.</p>
        </Link>
        <Link className="sport-card" href="/fantasy/">
          <p className="kicker">Fantasy</p>
          <h2>Free leagues</h2>
          <p>Lineup tools, tips, and free-league prep.</p>
        </Link>
      </div>
    </div>
  );
}
