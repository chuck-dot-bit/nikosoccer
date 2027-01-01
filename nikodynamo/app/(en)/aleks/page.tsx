import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo",
  description:
    "AleksDynamo is the women's section of NikoDynamo: landing page, shop category, training, and video. Built so it can later serve aleksdynamo.com.",
  path: "/aleks",
});

export default function AleksPage() {
  return (
    <div className="wrap page aleks-page">
      <section className="hero aleks-hero">
        <p className="kicker">Women&apos;s game</p>
        <h1>AleksDynamo</h1>
        <p className="lede">
          The women&apos;s section of NikoDynamo. Same family brand, its own landing page and shop
          category, ready to move to aleksdynamo.com when that domain is pointed here.
        </p>
        <div className="hero-ctas">
          <Link className="cta" href="/aleks/shop/">
            Shop women&apos;s gear
          </Link>
          <Link className="cta ghost" href="/video/">
            Watch video
          </Link>
        </div>
      </section>
      <div className="sport-grid">
        <Link className="sport-card" href="/aleks/shop/">
          <p className="kicker">Shop category</p>
          <h2>Women&apos;s kit</h2>
          <p>Youth and training pieces from the catalog, filtered for the women&apos;s game.</p>
        </Link>
        <Link className="sport-card" href="/tips/">
          <p className="kicker">Training</p>
          <h2>Keeper notes</h2>
          <p>Set position, diving, and distribution work for every keeper.</p>
        </Link>
        <Link className="sport-card" href="/football/">
          <p className="kicker">Football</p>
          <h2>The worldwide game</h2>
          <p>Match notes and gear for football in Canada, the UK, Europe, and beyond.</p>
        </Link>
      </div>
    </div>
  );
}
