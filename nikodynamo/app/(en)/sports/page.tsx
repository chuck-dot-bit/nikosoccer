import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sports",
  description: "NikoDynamo sport shops for football, hockey, and other field and court sports.",
  path: "/sports",
});

const sports = [
  ["/football/", "Football", "Goalkeeper gear and football training."],
  ["/hockey/", "Hockey", "Sticks, skates, and rink training."],
  ["/cfl/", "CFL", "Canadian football gear."],
  ["/nfl/", "NFL", "American football gear."],
  ["/lacrosse/", "Lacrosse", "Field and box lacrosse gear."],
  ["/handball/", "Handball", "Goalkeeper padding, court shoes, and balls."],
  ["/rugby/", "Rugby", "Balls, scrum caps, mouthguards, and boots."],
  ["/padel/", "Padel", "Rackets, balls, court shoes, and bags."],
  ["/pickleball/", "Pickleball", "Paddles, balls, and court shoes."],
] as const;

export default function SportsPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Sports"
        title="Sport shops"
        lede="Pick a sport, then open the matching shop. Fitness, running, and training sit in their own sections."
      />
      <div className="sport-grid">
        {sports.map(([href, title, text]) => (
          <Link key={href} className="sport-card" href={href}>
            <p className="kicker">Sport</p>
            <h2>{title}</h2>
            <p>{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
