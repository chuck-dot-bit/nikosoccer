import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Fantasy",
  description: "Fantasy football and hockey on NikoDynamo: gear, tools, tips, and free leagues only.",
  path: "/fantasy",
});

export default function FantasyPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Fantasy"
        title="Fantasy tools and free leagues"
        lede="Draft prep, lineup notes, and training gear for free leagues. Coverage stays on tools, tips, and kit."
      />
      <div className="prose">
        <h2>What belongs here</h2>
        <p>
          Fantasy on NikoDynamo is a notebook for free leagues: how to set a lineup, which training
          tools help you watch a player, and which gloves or bags belong in a kit bag. Join a free
          league with friends, keep a simple scoresheet, and use public stats pages from the league
          itself.
        </p>
        <h2>Tips that travel</h2>
        <ul>
          <li>Write the roster before kickoff so a late scratch does not scramble the whole card.</li>
          <li>Watch the first ten minutes of a match for role changes, not just the box score.</li>
          <li>Keep one backup plan for a goalkeeper or a starting quarterback.</li>
        </ul>
        <h2>Gear for the watch party</h2>
        <p>
          The shop carries training kit you can use between fixtures. Open a country listing, then
          check the product page on Amazon for the current details.
        </p>
      </div>
      <p style={{ marginTop: "1.2rem" }}>
        <Link className="cta" href="/shop/">
          Shop training gear
        </Link>
      </p>
    </div>
  );
}
