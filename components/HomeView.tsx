import Link from "next/link";
import { Accomplishments } from "@/components/Accomplishments";
import { RecruitLink } from "@/components/RecruitLink";
import { ScholarshipQuote } from "@/components/ScholarshipQuote";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";

export function HomeView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.home;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Niko",
    jobTitle: copy.jsonLdJob,
    description: copy.jsonLdDescription,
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
              alt={copy.heroAltFence}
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
                  srcSet="/images/niko-hero-smile-wide.jpg"
                  width={2380}
                  height={2100}
                />
                <img
                  src="/images/niko-hero-smile.jpg"
                  alt={copy.heroAltPortrait}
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
            <p className="hero-kicker">{copy.heroKicker}</p>
            <h1>
              <span className="hero-name">Niko</span>
              <span className="hero-lockup">
                <span className="hero-numeral" aria-hidden="true">
                  1
                </span>
                <span className="sr">{copy.numberOne}</span>
                <span className="hero-keeper">{copy.keeper}</span>
              </span>
            </h1>
            <p className="hero-clubs">{copy.clubs}</p>
            <nav className="hero-ctas" aria-label={copy.onThisPage}>
              <a className="hero-cta" href="#reel">
                {copy.highlightReel}
              </a>
              <a className="hero-cta ghost" href="#results">
                {copy.accomplishments}
              </a>
              <a className="hero-cta ghost" href="#contact">
                {copy.forCoaches}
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
            <span className="sr">{copy.jersey}</span>
            {copy.goalkeeper}
          </p>
          <dl className="facts" aria-label={copy.playerCard}>
            {copy.stats.map((stat) => (
              <div
                key={stat.label}
                className={
                  stat.label === "2026–27" ? "fact-season" : stat.value === dict.recruitLabel ? "fact-contact" : undefined
                }
              >
                <dt>{stat.label}</dt>
                <dd>{stat.value === dict.recruitLabel ? <RecruitLink locale={locale} /> : stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="block" id="reel">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              01
            </span>
            {copy.sectionHighlights}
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
                aria-label={copy.reelAria}
              >
                <source src="https://media.nikosoccer.football/niko-reel-v21.mp4" type="video/mp4" />
              </video>
            </div>
            <figcaption>{copy.reelCaption}</figcaption>
          </figure>
        </section>

        <section className="block" id="teams">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              02
            </span>
            {copy.sectionTeams}
          </h2>
          <ul className="team-grid">
            {copy.teams.map((team) => (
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
            {copy.sectionAccomplishments}
          </h2>
          <Accomplishments locale={locale} />
        </section>

        <section className="block" id="strengths">
          <h2 className="section-title">
            <span className="idx" aria-hidden="true">
              04
            </span>
            {copy.sectionStrengths}
          </h2>
          <ul className="strength-grid">
            {copy.strengths.map((item, index) => (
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
            {copy.sectionCoaches}
          </h2>
          <figure className="coach-shot">
            <img
              src="/images/standing-in-goal.jpg"
              alt={copy.coachAlt}
              width={1600}
              height={900}
            />
          </figure>
          <p className="lede">{copy.coachLede}</p>
          <ScholarshipQuote locale={locale} />

          <h3 className="coach-subhead">{copy.snapshotTitle}</h3>
          <dl className="coach-snapshot" aria-label={copy.snapshotTitle}>
            {copy.snapshot.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="coach-subhead">{copy.pillarsTitle}</h3>
          <ul className="coach-pillars">
            {copy.pillars.map((item, index) => (
              <li key={item.title}>
                <span className="idx" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{item.title}</h4>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>

          <h3 className="coach-subhead">{copy.requestTitle}</h3>
          <ul className="coach-request">
            {copy.requests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="contact-row">
            <RecruitLink locale={locale} />
          </p>
          <nav className="more" aria-label={copy.moreOnSite}>
            <Link href="/tips/">{copy.tipsLink}</Link>
            <Link href="/brief/">{copy.briefLink}</Link>
            <Link href="/sports-management/">{copy.sportsLink}</Link>
            <Link href={localizedHref(locale, "/about")}>{copy.aboutLink}</Link>
          </nav>
        </section>
      </div>
    </>
  );
}
