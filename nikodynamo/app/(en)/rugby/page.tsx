import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Rugby",
  description: "Rugby gear on NikoDynamo: balls, scrum caps, mouthguards, boots, and tackle bags.",
  path: "/rugby",
});

export default function RugbyPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Rugby"
        title="Rugby"
        lede="Rugby balls, scrum caps, mouthguards, boots, and tackle bags for training and match play."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/rugby/shop/">
          <p className="kicker">Shop</p>
          <h2>Rugby gear</h2>
          <p>Balls, scrum caps, mouthguards, boots, and tackle bags with verified marketplace listings.</p>
        </Link>
        <Link className="sport-card" href="/aleks/rugby/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s rugby</h2>
          <p>Women&apos;s and unisex balls, scrum caps, mouthguards, and boots.</p>
        </Link>
        <Link className="sport-card" href="/padel/">
          <p className="kicker">Padel</p>
          <h2>Padel</h2>
          <p>Rackets, balls, court shoes, and bags.</p>
        </Link>
      </div>
    </div>
  );
}
