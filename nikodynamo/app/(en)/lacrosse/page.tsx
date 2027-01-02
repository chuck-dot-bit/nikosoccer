import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Lacrosse",
  description: "Field and box lacrosse gear on NikoDynamo: sticks, gloves, pads, goalie gear, balls, bags, and training aids.",
  path: "/lacrosse",
});

export default function LacrossePage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Lacrosse"
        title="Field and box lacrosse"
        lede="Sticks, gloves, arm guards, shoulder and rib pads, goalie gear, balls, bags, and training aids. Helmets are listed only when the Amazon listing states NOCSAE certification."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/lacrosse/shop/">
          <p className="kicker">Shop</p>
          <h2>Lacrosse gear</h2>
          <p>Canada and US Amazon listings for field and box lacrosse.</p>
        </Link>
        <Link className="sport-card" href="/aleks/lacrosse/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s lacrosse</h2>
          <p>Women&apos;s sticks, lacrosse headgear, goggles, and training gear.</p>
        </Link>
        <Link className="sport-card" href="/hockey/">
          <p className="kicker">Hockey</p>
          <h2>Ice hockey</h2>
          <p>Sticks, skates, certified ice hockey helmets, and training aids.</p>
        </Link>
      </div>
    </div>
  );
}
