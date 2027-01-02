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
        <Link className="sport-card" href="/aleks/hockey/">
          <p className="kicker">Hockey</p>
          <h2>Women&apos;s hockey</h2>
          <p>Women&apos;s skates, gloves, pants, sticks, and training aids.</p>
        </Link>
        <Link className="sport-card" href="/aleks/cfl/">
          <p className="kicker">CFL</p>
          <h2>Women&apos;s CFL football</h2>
          <p>Women&apos;s-fit gloves, Canadian-size balls, and training gear.</p>
        </Link>
        <Link className="sport-card" href="/aleks/nfl/">
          <p className="kicker">NFL</p>
          <h2>Women&apos;s NFL football</h2>
          <p>Women&apos;s-fit gloves, training gear, and women&apos;s football apparel.</p>
        </Link>
        <Link className="sport-card" href="/aleks/lacrosse/">
          <p className="kicker">Lacrosse</p>
          <h2>Women&apos;s lacrosse</h2>
          <p>Women&apos;s sticks, lacrosse headgear, goggles, and training gear.</p>
        </Link>
        <Link className="sport-card" href="/aleks/handball/">
          <p className="kicker">Handball</p>
          <h2>Women&apos;s handball</h2>
          <p>Court shoes, resin-free balls, protective shorts, and training aids.</p>
        </Link>
        <Link className="sport-card" href="/aleks/rugby/">
          <p className="kicker">Rugby</p>
          <h2>Women&apos;s rugby</h2>
          <p>Balls, scrum caps, mouthguards, boots, and tackle bags.</p>
        </Link>
        <Link className="sport-card" href="/aleks/padel/">
          <p className="kicker">Padel</p>
          <h2>Women&apos;s padel</h2>
          <p>Women&apos;s rackets and court shoes, plus balls and bags.</p>
        </Link>
        <Link className="sport-card" href="/aleks/pickleball/">
          <p className="kicker">Pickleball</p>
          <h2>Women&apos;s pickleball</h2>
          <p>Paddles, balls, and court shoes.</p>
        </Link>
        <Link className="sport-card" href="/aleks/fitness/">
          <p className="kicker">Fitness</p>
          <h2>Fitness and home gym</h2>
          <p>Walking pads, bands, mats, and strength gear.</p>
        </Link>
        <Link className="sport-card" href="/aleks/running/">
          <p className="kicker">Running</p>
          <h2>Walking and running</h2>
          <p>Shoes, hydration, and reflective gear.</p>
        </Link>
        <Link className="sport-card" href="/aleks/training/">
          <p className="kicker">Training</p>
          <h2>Training and recovery</h2>
          <p>Rebounders, recovery tools, and sport watches.</p>
        </Link>
      </div>
    </div>
  );
}
