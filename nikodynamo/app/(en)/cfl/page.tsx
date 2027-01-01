import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "CFL Football",
  description: "Canadian football gear on NikoDynamo: Canadian-size footballs, training gear, protective gear, and fan jerseys.",
  path: "/cfl",
});

export default function CflPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="CFL football"
        title="Canadian football"
        lede="Canadian-size footballs, kicking gear, pads, and fan jerseys. The Canada shop carries the widest CFL selection."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/cfl/shop/">
          <p className="kicker">Shop</p>
          <h2>CFL gear</h2>
          <p>Footballs, training gear, protective gear, and fan jerseys with Canada and US listings.</p>
        </Link>
        <Link className="sport-card" href="/aleks/cfl/">
          <p className="kicker">AleksDynamo</p>
          <h2>Women&apos;s CFL football</h2>
          <p>Women&apos;s-fit gloves, training gear, and women&apos;s football apparel.</p>
        </Link>
        <Link className="sport-card" href="/nfl/">
          <p className="kicker">NFL</p>
          <h2>NFL football</h2>
          <p>NFL-size footballs, receiver gloves, and training equipment.</p>
        </Link>
      </div>
    </div>
  );
}
