import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Football",
  description: "Football and soccer worldwide on NikoDynamo: goalkeeper gear, The Sharp Keeper, and training notes.",
  path: "/football",
});

export default function FootballPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Football"
        title="Football worldwide"
        lede="Soccer from Canada, the UK, Europe, MLS, and beyond. Gear first, then the keeper's view of the match."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/shop/">
          <p className="kicker">Shop</p>
          <h2>Keeper gear</h2>
          <p>Gloves, protection, grip care, and training kit with country-specific Amazon listings.</p>
        </Link>
        <Link className="sport-card" href="/brief/">
          <p className="kicker">The Sharp Keeper</p>
          <h2>Match notes</h2>
          <p>Premier League and MLS stories written from the goalkeeper's chair.</p>
        </Link>
        <Link className="sport-card" href="/tips/">
          <p className="kicker">Training</p>
          <h2>Tips</h2>
          <p>Set position, diving, and distribution. Practical notes for keepers aged 10 to 42.</p>
        </Link>
      </div>
    </div>
  );
}
