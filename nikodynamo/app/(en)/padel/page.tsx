import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Padel",
  description: "Padel gear on NikoDynamo: rackets, balls, court shoes, and bags.",
  path: "/padel",
});

export default function PadelPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Padel"
        title="Padel"
        lede="Padel rackets, balls, court shoes, and bags for club and match play."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/padel/shop/">
          <p className="kicker">Shop</p>
          <h2>Padel gear</h2>
          <p>Rackets, balls, court shoes, and bags with verified marketplace listings.</p>
        </Link>
        <Link className="sport-card" href="/aleks/padel/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s padel</h2>
          <p>Women&apos;s rackets and court shoes, plus balls and bags.</p>
        </Link>
        <Link className="sport-card" href="/pickleball/">
          <p className="kicker">Pickleball</p>
          <h2>Pickleball</h2>
          <p>Paddles, balls, and court shoes, listed first for the US and Canada.</p>
        </Link>
        <Link className="sport-card" href="/handball/">
          <p className="kicker">Handball</p>
          <h2>Handball</h2>
          <p>Goalkeeper padding, court shoes, and resin-free balls.</p>
        </Link>
      </div>
    </div>
  );
}
