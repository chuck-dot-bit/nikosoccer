import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pickleball",
  description: "Pickleball paddles, balls, and court shoes.",
  path: "/pickleball",
});

export default function Page() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Pickleball"
        title="Pickleball"
        lede="Pickleball paddles, balls, and court shoes."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/pickleball/shop/">
          <p className="kicker">Shop</p>
          <h2>Pickleball gear</h2>
          <p>Verified marketplace listings. Choose a country, then open the matching Amazon page.</p>
        </Link>
        <Link className="sport-card" href="/aleks/pickleball/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women's pickleball</h2>
          <p>Paddles, balls, and court shoes for club and backyard play.</p>
        </Link>
        <Link className="sport-card" href="/sports/">
          <p className="kicker">Sports</p>
          <h2>All sports</h2>
          <p>Football, hockey, and the other sport shops.</p>
        </Link>
      </div>
    </div>
  );
}
