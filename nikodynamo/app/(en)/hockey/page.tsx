import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hockey",
  description: "Hockey gear on NikoDynamo: sticks, skates, helmets, gloves, goalie gear, training aids, and practice jerseys.",
  path: "/hockey",
});

export default function HockeyPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Hockey"
        title="Hockey"
        lede="Sticks, skates, helmets, gloves, goalie gear, and off-ice training. Fan jerseys are practice and rink wear, not official league merchandise."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/hockey/shop/">
          <p className="kicker">Shop</p>
          <h2>Hockey gear</h2>
          <p>Canada and US Amazon listings for players, goalies, and rink training.</p>
        </Link>
        <Link className="sport-card" href="/aleks/hockey/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s hockey</h2>
          <p>Women&apos;s skates, gloves, pants, sticks, and training aids.</p>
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
