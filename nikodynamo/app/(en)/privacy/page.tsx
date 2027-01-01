import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { operatorLocation, operatorName } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "Privacy policy for nikodynamo.com, covering Cloudflare edge logs, affiliate clicks, and a no-sale commitment.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Legal"
        title="Privacy Policy"
        lede="nikodynamo.com is a static site. It collects as little as it can. Last updated 1 January 2027."
      />
      <div className="prose legal-prose">
        <h2>Who operates this site</h2>
        <p>
          NikoDynamo is operated by {operatorName} in {operatorLocation}. There are no user accounts,
          no comment system, and no checkout on this site.
        </p>
        <h2>Cloudflare edge logs</h2>
        <p>
          The site is served through Cloudflare. Cloudflare may process standard technical logs such
          as IP address, browser type, requested URL, and time of visit. Those logs deliver the site,
          keep it available, and protect it from abuse.
        </p>
        <h2>External links and affiliate clicks</h2>
        <p>
          If you follow a link to another website, that site may collect information under its own
          policy. When the shop uses an affiliate link, the merchant may record that you arrived from
          this site so a commission can be attributed. nikodynamo.com does not receive payment details
          from those merchants.
        </p>
        <h2>No analytics or ad scripts</h2>
        <p>
          This site does not run analytics tags, advertising pixels, or ad scripts. Language and shop
          country choices stay in the browser&apos;s local storage.
        </p>
        <h2>No sale of personal data</h2>
        <p>NikoDynamo does not sell personal data and does not ask visitors to create an account.</p>
        <h2>Contact</h2>
        <p>
          Privacy questions can go to the operator, {operatorName}, in {operatorLocation}. See also
          the <Link href="/terms/">Terms &amp; Conditions</Link>.
        </p>
      </div>
    </div>
  );
}
