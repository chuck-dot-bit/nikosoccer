import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { recruitingEmail } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for nikosoccer.football, including site use, intellectual property, external links, Niko Shop affiliate disclosure, and editorial disclaimers.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Legal"
        title="Terms & Conditions"
        lede="These terms cover use of nikosoccer.football. Last updated 21 December 2026."
      />
      <div className="prose legal-prose">
        <h2>Site use</h2>
        <p>
          NikoSoccer (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates nikosoccer.football, the
          recruiting and editorial site for Niko, a Class of 2027 goalkeeper from Vancouver, BC. You
          may browse the pages, watch the highlight reel, and read the published notes. Do not misuse
          the site, attempt to disrupt it, or copy it for a misleading purpose.
        </p>
        <p>
          The player information is provided for college coaches and other visitors who want a clear
          picture of Niko&apos;s soccer. It is not a contract, an offer of admission, or a guarantee
          of any recruiting outcome.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The text, photos, graphics, and layout on this site belong to NikoSoccer / nikosoccer.football
          unless a page says otherwise. You may link to public pages. You may not republish the photos,
          highlight reel, or written pieces as your own without permission.
        </p>

        <h2>External links</h2>
        <p>
          Some pages link to other websites, including news sources and, when Niko Shop opens product
          links, merchant pages. Those sites have their own terms and privacy practices. nikosoccer.football
          is not responsible for their content or availability.
        </p>

        <h2>Niko Shop and affiliate links</h2>
        <p>
          Niko Shop is a gear preview. When a product link is an affiliate link, nikosoccer.football may
          earn a commission if you buy through that link, at no extra cost to you. Affiliate links will
          be marked as such. Until a real merchant link is added, Niko Shop does not sell products and
          does not send you to a checkout.
        </p>

        <h2>The Sharp Keeper, Bets, and Laughs</h2>
        <p>
          The Sharp Keeper, Bets, and Laughs are entertainment and editorial writing. They are not
          financial advice, gambling advice, or a recommendation to place a bet. Odds, payouts, and
          sportsbook details can change, and a story is not a prediction you should rely on with money.
        </p>
        <p>
          Sports betting is for adults of legal age where it is allowed. In British Columbia and much of
          Canada that age is 19+. If you are under the legal age where you live, do not use betting
          products. If gambling is causing harm, seek local help.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can go to{" "}
          <a href={`mailto:${recruitingEmail}`}>{recruitingEmail}</a>. See also the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
