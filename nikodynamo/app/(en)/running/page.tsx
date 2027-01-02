import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Walking & Running",
  description: "Walking shoes, running shoes, hydration, and reflective gear.",
  path: "/running",
});

export default function Page() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Walking & Running"
        title="Walking & Running"
        lede="Walking shoes, running shoes, hydration, and reflective gear."
      />
      <div className="sport-grid">
        <Link className="sport-card" href="/running/shop/">
          <p className="kicker">Shop</p>
          <h2>Walking & Running gear</h2>
          <p>Verified marketplace listings. Choose a country, then open the matching Amazon page.</p>
        </Link>
        <Link className="sport-card" href="/aleks/running/">
          <p className="kicker">AleksDynamo</p>
          <h2>Walking and running</h2>
          <p>Shoes, hydration, and reflective gear.</p>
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
