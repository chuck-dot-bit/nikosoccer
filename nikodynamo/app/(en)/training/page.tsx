import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Training & Recovery",
  description: "Rebounders, recovery tools, and sport watches for players and parents.",
  path: "/training",
});

export default function Page() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Training & Recovery"
        title="Training & Recovery"
        lede="Rebounders, recovery tools, and sport watches for players and parents."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/training/shop/">
          <p className="kicker">Shop</p>
          <h2>Training & Recovery gear</h2>
          <p>Verified marketplace listings. Choose a country, then open the matching Amazon page.</p>
        </Link>
        <Link className="sport-card" href="/aleks/training/">
          <p className="kicker">AleksDynamo</p>
          <h2>Training and recovery</h2>
          <p>Rebounders, recovery tools, and sport watches.</p>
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
