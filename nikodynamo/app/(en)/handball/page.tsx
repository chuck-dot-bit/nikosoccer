import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Handball",
  description: "Handball gear on NikoDynamo: goalkeeper padding, shorts, court shoes, handballs, resin-free training balls, goals, and training aids.",
  path: "/handball",
});

export default function HandballPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Handball"
        title="Handball"
        lede="Goalkeeper padding, shorts, court shoes, handballs, resin-free training balls, goals, and training aids. Handball goalkeepers do not wear gloves."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/handball/shop/">
          <p className="kicker">Shop</p>
          <h2>Handball gear</h2>
          <p>Goalkeeper padding first, then court shoes, resin-free balls, and training goals.</p>
        </Link>
        <Link className="sport-card" href="/aleks/handball/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s handball</h2>
          <p>Women&apos;s and unisex shoes, resin-free balls, and protective shorts.</p>
        </Link>
        <Link className="sport-card" href="/rugby/">
          <p className="kicker">Rugby</p>
          <h2>Rugby</h2>
          <p>Balls, scrum caps, mouthguards, boots, and tackle bags.</p>
        </Link>
      </div>
    </div>
  );
}
