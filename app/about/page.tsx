import type { Metadata } from "next";
import Link from "next/link";
import { Accomplishments } from "@/components/Accomplishments";
import { PageHeader } from "@/components/PageHeader";
import { RecruitLink } from "@/components/RecruitLink";
import { pageMeta } from "@/lib/seo";
import { bio } from "@/lib/site";

const description =
  "Niko is a Class of 2027 goalkeeper from Vancouver, BC. He plays for Sir Charles Tupper Secondary and ICSF Columbus Roma, and has been a keeper since age 8.";

export const metadata: Metadata = {
  ...pageMeta({
    title: "About Niko",
    description,
    path: "/about",
  }),
  title: { absolute: "About Niko" },
  authors: [{ name: "Niko" }],
  creator: "Niko",
  keywords: [
    "Niko",
    "goalkeeper",
    "Class of 2027",
    "Vancouver",
    "Sir Charles Tupper",
    "ICSF Columbus Roma",
    "soccer recruiting",
  ],
  openGraph: {
    title: "About Niko",
    description,
    url: "/about",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Niko, goalkeeper, Class of 2027",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="wrap page">
      <PageHeader kicker="About" title="Niko — #1 Keeper" />
      <div className="prose about-prose">
        {bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          College coaches can watch the highlight reel on the <Link href="/#reel">home page</Link>.
        </p>
        <p>
          <RecruitLink />
        </p>
      </div>
      <section className="block">
        <h2 className="section-title">Accomplishments</h2>
        <Accomplishments />
      </section>
    </div>
  );
}
