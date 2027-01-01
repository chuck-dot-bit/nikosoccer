import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { operatorLocation, operatorName } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: "NikoDynamo is a family-run, gear-first sports brand operated by Steve Samchuck in Canada.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="About"
        title="A family sports brand"
        lede="NikoDynamo is gear-first: football worldwide, goalkeeping, hockey, NFL, and fantasy tools, plus AleksDynamo for the women's game."
      />
      <div className="prose">
        <p>
          The commercial shop, goalkeeper tips, The Sharp Keeper news brief, and Laughs moved here
          from the recruiting site so coaches can keep a clean profile on nikosoccer.football.
        </p>
        <p>
          The audience is players and fans from about 10 to 42, men and women. The tone is ambitious
          and video-forward. Fantasy coverage stays on gear, tools, tips, and free leagues.
        </p>
        <p>
          Operated by {operatorName} in {operatorLocation}. Niko&apos;s recruiting profile stays at{" "}
          <a href="https://nikosoccer.football">nikosoccer.football</a>.
        </p>
        <p>
          <Link href="/shop/">Open the shop</Link>
        </p>
      </div>
    </div>
  );
}
