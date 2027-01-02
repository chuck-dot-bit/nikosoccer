import Link from "next/link";
import type { SportShopId } from "@/lib/shop";

const copy: Record<SportShopId, { kicker: string; title: string; lede: string; shop: string }> = {
  hockey: {
    kicker: "AleksDynamo hockey",
    title: "Women's hockey",
    lede: "Women's hockey skates, gloves, pants, sticks, and off-ice training aids, plus a CSA and HECC certified ice hockey helmet on the Canada shop.",
    shop: "/aleks/hockey/shop/",
  },
  cfl: {
    kicker: "AleksDynamo CFL",
    title: "Women's Canadian football",
    lede: "Women's-fit football gloves, Canadian-size footballs, training gear, and women's football apparel.",
    shop: "/aleks/cfl/shop/",
  },
  nfl: {
    kicker: "AleksDynamo NFL",
    title: "Women's NFL football",
    lede: "Women's-fit football gloves, training gear, protective gear, and women's football apparel.",
    shop: "/aleks/nfl/shop/",
  },
  lacrosse: {
    kicker: "AleksDynamo lacrosse",
    title: "Women's lacrosse",
    lede: "Women's lacrosse sticks, goalie gloves, balls, and training aids, plus women's lacrosse headgear and goggles.",
    shop: "/aleks/lacrosse/shop/",
  },
  handball: {
    kicker: "AleksDynamo handball",
    title: "Women's handball",
    lede: "Women's and unisex handball shoes, resin-free balls, protective shorts, and training aids. Goalkeepers do not wear gloves.",
    shop: "/aleks/handball/shop/",
  },
  rugby: {
    kicker: "AleksDynamo rugby",
    title: "Women's rugby",
    lede: "Women's and unisex rugby balls, scrum caps, mouthguards, boots, and tackle bags.",
    shop: "/aleks/rugby/shop/",
  },
  padel: {
    kicker: "AleksDynamo padel",
    title: "Women's padel",
    lede: "Women's padel rackets and court shoes, plus balls and bags for match play.",
    shop: "/aleks/padel/shop/",
  },
};

export function AleksSportLanding({ sport }: { sport: SportShopId }) {
  const text = copy[sport];
  return (
    <div className="wrap page aleks-page">
      <section className="hero aleks-hero">
        <p className="kicker">{text.kicker}</p>
        <h1>{text.title}</h1>
        <p className="lede">{text.lede}</p>
        <div className="hero-ctas">
          <Link className="cta" href={text.shop}>
            Shop this section
          </Link>
          <Link className="cta ghost" href="/aleks/">
            AleksDynamo home
          </Link>
        </div>
      </section>
      <nav className="sport-grid" aria-label="AleksDynamo sports">
        <Link className="sport-card" href="/aleks/hockey/">
          <p className="kicker">Hockey</p>
          <h2>Women&apos;s hockey</h2>
          <p>Skates, gloves, pants, sticks, and training aids.</p>
        </Link>
        <Link className="sport-card" href="/aleks/cfl/">
          <p className="kicker">CFL</p>
          <h2>Women&apos;s CFL football</h2>
          <p>Gloves, Canadian-size balls, and training gear.</p>
        </Link>
        <Link className="sport-card" href="/aleks/nfl/">
          <p className="kicker">NFL</p>
          <h2>Women&apos;s NFL football</h2>
          <p>Gloves, training gear, and women&apos;s football apparel.</p>
        </Link>
        <Link className="sport-card" href="/aleks/lacrosse/">
          <p className="kicker">Lacrosse</p>
          <h2>Women&apos;s lacrosse</h2>
          <p>Women&apos;s sticks, headgear, goggles, and training gear.</p>
        </Link>
        <Link className="sport-card" href="/aleks/handball/">
          <p className="kicker">Handball</p>
          <h2>Women&apos;s handball</h2>
          <p>Court shoes, resin-free balls, and protective shorts.</p>
        </Link>
        <Link className="sport-card" href="/aleks/rugby/">
          <p className="kicker">Rugby</p>
          <h2>Women&apos;s rugby</h2>
          <p>Balls, scrum caps, mouthguards, and boots.</p>
        </Link>
        <Link className="sport-card" href="/aleks/padel/">
          <p className="kicker">Padel</p>
          <h2>Women&apos;s padel</h2>
          <p>Women&apos;s rackets, court shoes, balls, and bags.</p>
        </Link>
      </nav>
    </div>
  );
}
