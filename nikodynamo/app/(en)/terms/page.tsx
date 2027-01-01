import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { operatorLocation, operatorName } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for nikodynamo.com, including site use, shop affiliate disclosure, and editorial notes.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Legal"
        title="Terms & Conditions"
        lede="These terms cover use of nikodynamo.com. Last updated 1 January 2027."
      />
      <div className="prose legal-prose">
        <h2>Site use</h2>
        <p>
          NikoDynamo is operated by {operatorName} in {operatorLocation}. You may browse the pages,
          read the published notes, and follow shop links. Do not misuse the site, attempt to disrupt
          it, or copy it for a misleading purpose.
        </p>
        <h2>Intellectual property</h2>
        <p>
          The text, graphics, and layout on this site belong to NikoDynamo unless a page says
          otherwise. You may link to public pages. You may not republish the written pieces as your
          own without permission.
        </p>
        <h2>External links</h2>
        <p>
          Some pages link to other websites, including news sources and merchant pages. Those sites
          have their own terms and privacy practices. NikoDynamo is not responsible for their content
          or availability.
        </p>
        <h2>Shop and affiliate links</h2>
        <p>
          The shop links to Amazon marketplaces. As an Amazon Associate I earn from qualifying
          purchases. Affiliate links are marked as such. NikoDynamo does not sell products directly
          and does not take payment on this site. Amazon handles checkout, pricing, and delivery.
          Product pages never show a hardcoded price.
        </p>
        <h2>The Sharp Keeper, Laughs, and fantasy</h2>
        <p>
          The Sharp Keeper and Laughs are entertainment and editorial writing about sport. Fantasy
          pages cover gear, tools, tips, and free leagues only. Training notes are general ideas, not
          coaching for a specific match.
        </p>
        <h2>AleksDynamo</h2>
        <p>
          AleksDynamo is the women&apos;s section of NikoDynamo, currently served at /aleks/ on this
          domain.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms can go to {operatorName} in {operatorLocation}. See also the{" "}
          <Link href="/privacy/">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
