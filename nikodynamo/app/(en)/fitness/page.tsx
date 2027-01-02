import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Fitness & Home Gym",
  description: "Walking pads, treadmills, bands, mats, and home strength gear.",
  path: "/fitness",
});

export default function Page() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Fitness & Home Gym"
        title="Fitness & Home Gym"
        lede="Walking pads, treadmills, bands, mats, and home strength gear."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/fitness/shop/">
          <p className="kicker">Shop</p>
          <h2>Fitness & Home Gym gear</h2>
          <p>Verified marketplace listings. Choose a country, then open the matching Amazon page.</p>
        </Link>
        <Link className="sport-card" href="/aleks/fitness/">
          <p className="kicker">AleksDynamo</p>
          <h2>Fitness and home gym</h2>
          <p>Walking pads, bands, mats, and strength gear.</p>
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
