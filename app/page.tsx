import type { Metadata } from "next";
import Link from "next/link";
import { Accomplishments } from "@/components/Accomplishments";
import { RecruitLink } from "@/components/RecruitLink";
import { pageMeta } from "@/lib/seo";
import {
  coachPillars,
  coachRequests,
  coachSnapshot,
  playerStats,
  siteDescription,
  strengths,
  teams,
} from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Niko | Goalkeeper",
    description: siteDescription,
    path: "/",
  }),
  title: { absolute: "Niko | Goalkeeper" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Niko",
  jobTitle: "Goalkeeper",
  description:
    "Class of 2027 goalkeeper from Vancouver, BC. Plays for Sir Charles Tupper Secondary and ICSF Columbus Roma.",
  height: {
    "@type": "QuantitativeValue",
    value: 185,
    unitCode: "CMT",
  },
  homeLocation: {
    "@type": "Place",
    name: "Vancouver, BC, Canada",
  },
  affiliation: {
    "@type": "HighSchool",
    name: "Sir Charles Tupper Secondary",
  },
  memberOf: [
    { "@type": "SportsTeam", name: "Sir Charles Tupper Tigers", sport: "Soccer" },
    { "@type": "SportsTeam", name: "ICSF Columbus Roma", sport: "Soccer" },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="hero" aria-label="Niko">
        <div className="hero-stage">
        <figure className="hero-shot hero-fence">
          <img
            src="/images/fence-action.jpg"
            alt="Niko in an orange number 1 kit, seen through a chain-link fence with one arm raised."
            width={1800}
            height={1012}
            fetchPriority="high"
          />
        </figure>
        <figure className="hero-shot hero-portrait">
          <span className="hero-portrait-slot">
            <picture>
              <source
                media="(min-width: 880px)"
                srcSet="/images/pro-club-orange-wide.jpg"
                width={2380}
                height={2100}
              />
              <img
                src="/images/pro-club-orange.jpg"
                alt="Niko in an orange ICSF Columbus kit, holding a ball in T1TAN gloves under stadium lights."
                width={1400}
                height={2100}
                fetchPriority="high"
              />
            </picture>
          </span>
        </figure>
        <svg className="hero-rule" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="62" y1="0" x2="52" y2="100" />
        </svg>
        <div className="hero-copy">
          <p className="hero-kicker">Goalkeeper · Class of 2027</p>
          <h1>
            <span className="hero-name">Niko</span>
            <span className="hero-lockup">
              <span className="hero-numeral" aria-hidden="true">
                1
              </span>
              <span className="sr">number 1 </span>
              <span className="hero-keeper">Keeper</span>
            </span>
          </h1>
          <p className="hero-clubs">ICSF Columbus · Sir Charles Tupper</p>
          <nav className="hero-ctas" aria-label="On this page">
            <a className="hero-cta" href="#reel">
              Highlight reel
            </a>
            <a className="hero-cta ghost" href="#results">
              Accomplishments
            </a>
            <a className="hero-cta ghost" href="#contact">
              For coaches
            </a>
          </nav>
        </div>
        </div>
      </section>

      <div className="wrap">
        <section className="block player-card" id="card">
          <p className="role">
            <span className="jersey" aria-hidden="true">
              1
            </span>
            <span className="sr">Jersey number 1. </span>
            Goalkeeper
          </p>
          <dl className="facts" aria-label="Player card">
            {playerStats.map((stat) => (
              <div
                key={stat.label}
                className={
                  stat.label === "2026–27" ? "fact-season" : stat.label === "Contact" ? "fact-contact" : undefined
                }
              >
                <dt>{stat.label}</dt>
                <dd>{stat.label === "Contact" ? <RecruitLink /> : stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="block" id="reel">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              01
            </span>
            Highlights
          </h2>
          <figure className="reel">
            <div className="reel-frame">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/poster.jpg"
                width={1280}
                height={720}
                aria-label="Niko goalkeeper highlight reel"
              >
                <source src="https://media.nikosoccer.football/niko-reel-v20.mp4" type="video/mp4" />
              </video>
            </div>
            <figcaption>Highlight reel, 2:32. Sir Charles Tupper Secondary and ICSF Columbus Roma.</figcaption>
          </figure>
        </section>

        <section className="block" id="teams">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              02
            </span>
            Teams
          </h2>
          <ul className="team-grid">
            {teams.map((team) => (
              <li key={team.name} className="team-card">
                <p className="kicker">{team.side}</p>
                <h3>{team.name}</h3>
                <p>{team.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block" id="results">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              03
            </span>
            Accomplishments
          </h2>
          <Accomplishments />
        </section>

        <section className="block" id="strengths">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              04
            </span>
            Strengths
          </h2>
          <ul className="strength-grid">
            {strengths.map((item, index) => (
              <li key={item.title}>
                <span className="idx" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block" id="contact">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              05
            </span>
            For coaches
          </h2>
          <figure className="coach-shot">
            <img
              src="/images/standing-in-goal.jpg"
              alt="Niko standing in goal in an orange kit, with nearby players darkened and blurred."
              width={1600}
              height={900}
            />
          </figure>
          <p className="lede">
            The highlight reel is above. These notes are for college staff evaluating a goalkeeper:
            the facts on file, the habits that show up in matches, and the materials available on
            request.
          </p>

          <h3 className="coach-subhead">Coach evaluation snapshot</h3>
          <dl className="coach-snapshot" aria-label="Coach evaluation snapshot">
            {coachSnapshot.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="coach-subhead">Five goalkeeper evaluation pillars</h3>
          <ul className="coach-pillars">
            {coachPillars.map((item, index) => (
              <li key={item.title}>
                <span className="idx" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{item.title}</h4>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>

          <h3 className="coach-subhead">Available upon coach request</h3>
          <ul className="coach-request">
            {coachRequests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="contact-row">
            <RecruitLink />
          </p>
          <nav className="more" aria-label="More on this site">
            <Link href="/tips">Goalkeeper tips</Link>
            <Link href="/brief">The Sharp Keeper</Link>
            <Link href="/sports-management">Sports management</Link>
            <Link href="/shop">Niko Shop</Link>
            <Link href="/about">About Niko</Link>
          </nav>
        </section>
      </div>
    </>
  );
}
