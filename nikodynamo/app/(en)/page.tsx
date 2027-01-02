import Link from "next/link";
import { VideoGrid } from "@/components/VideoGrid";
import { getDictionary } from "@/lib/i18n";
import { formatBriefDate, storiesIn } from "@/lib/brief";

export default function HomePage() {
  const dict = getDictionary("en");
  const latest = storiesIn("soccer").slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="hero-kicker">{dict.home.kicker}</p>
          <h1>{dict.home.heading}</h1>
          <p className="lede">{dict.home.lede}</p>
          <div className="hero-ctas">
            <Link className="cta" href="/shop/">
              {dict.home.shopCta}
            </Link>
            <Link className="cta ghost" href="/video/">
              {dict.home.videoCta}
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap page">
        <h2 className="section-title">Sports</h2>
        <div className="sport-grid">
          <Link className="sport-card" href="/football/">
            <p className="kicker">NikoDynamo</p>
            <h2>Football</h2>
            <p>Goalkeeper gear, The Sharp Keeper, and training notes for football worldwide.</p>
          </Link>
          <Link className="sport-card" href="/hockey/">
            <p className="kicker">NikoDynamo</p>
            <h2>Hockey</h2>
            <p>Training gear, rink laughs, and video slots for hockey and the NHL.</p>
          </Link>
          <Link className="sport-card" href="/nfl/">
            <p className="kicker">NikoDynamo</p>
            <h2>NFL</h2>
            <p>Footwork gear, speed tools, and video slots for NFL training.</p>
          </Link>
          <Link className="sport-card" href="/handball/">
            <p className="kicker">NikoDynamo</p>
            <h2>Handball</h2>
            <p>Goalkeeper padding, court shoes, resin-free balls, and training goals.</p>
          </Link>
          <Link className="sport-card" href="/rugby/">
            <p className="kicker">NikoDynamo</p>
            <h2>Rugby</h2>
            <p>Balls, scrum caps, mouthguards, boots, and tackle bags.</p>
          </Link>
          <Link className="sport-card" href="/sports/">
            <p className="kicker">Sports</p>
            <h2>All sports</h2>
            <p>Football, hockey, lacrosse, handball, rugby, padel, and pickleball.</p>
          </Link>
          <Link className="sport-card" href="/fitness/">
            <p className="kicker">Fitness</p>
            <h2>Fitness &amp; home gym</h2>
            <p>Walking pads, treadmills, bands, mats, and strength gear.</p>
          </Link>
          <Link className="sport-card" href="/running/">
            <p className="kicker">Running</p>
            <h2>Walking &amp; running</h2>
            <p>Walking shoes, running shoes, hydration, and reflective gear.</p>
          </Link>
          <Link className="sport-card" href="/training/">
            <p className="kicker">Training</p>
            <h2>Training &amp; recovery</h2>
            <p>Rebounders, foam rollers, and sport watches for players and parents.</p>
          </Link>
          <Link className="sport-card" href="/padel/">
            <p className="kicker">NikoDynamo</p>
            <h2>Padel</h2>
            <p>Rackets, balls, court shoes, and bags.</p>
          </Link>
          <Link className="sport-card" href="/pickleball/">
            <p className="kicker">NikoDynamo</p>
            <h2>Pickleball</h2>
            <p>Paddles, balls, and court shoes.</p>
          </Link>
          <Link className="sport-card" href="/fantasy/">
            <p className="kicker">NikoDynamo</p>
            <h2>Fantasy</h2>
            <p>Gear, tools, tips, and free leagues for fantasy football and hockey.</p>
          </Link>
          <Link className="sport-card" href="/aleks/">
            <p className="kicker">Women&apos;s game</p>
            <h2>AleksDynamo</h2>
            <p>Landing page and shop category for women players, ready to stand on its own domain later.</p>
          </Link>
          <Link className="sport-card" href="/tips/">
            <p className="kicker">Training</p>
            <h2>Goalkeeper tips</h2>
            <p>Set position, diving, and distribution notes moved from the recruiting site.</p>
          </Link>
        </div>
        <h2 className="section-title">Video</h2>
        <VideoGrid />
        <h2 className="section-title">The Sharp Keeper</h2>
        <ul className="brief-grid">
          {latest.map((story) => (
            <li key={story.slug}>
              <Link className="brief-card" href={story.href}>
                <p className="brief-meta">
                  <time dateTime={story.date}>{formatBriefDate(story.date)}</time>
                  <span className="league-badge">{story.section}</span>
                </p>
                <h2>{story.title}</h2>
                <p>{story.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
