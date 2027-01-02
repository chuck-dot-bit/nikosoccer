import Link from "next/link";
import { Accomplishments } from "@/components/Accomplishments";
import { PageHeader } from "@/components/PageHeader";
import { RecruitLink } from "@/components/RecruitLink";
import { ScholarshipQuote } from "@/components/ScholarshipQuote";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";

export function AboutView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.about;

  return (
    <div className="wrap page">
      <PageHeader kicker={copy.kicker} title={copy.heading} />
      <div className="prose about-prose">
        {copy.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          {copy.reelBefore}
          <Link href={`${localizedHref(locale, "/")}#reel`}>{copy.reelLink}</Link>
          {copy.reelAfter}
        </p>
        <ScholarshipQuote locale={locale} />
        <p>
          <RecruitLink locale={locale} />
        </p>
      </div>
      <section className="block">
        <h2 className="section-title">{copy.accomplishments}</h2>
        <Accomplishments locale={locale} />
      </section>
    </div>
  );
}
