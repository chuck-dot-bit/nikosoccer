import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { recruitingEmail } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "Privacy policy for nikosoccer.football, covering Cloudflare edge logs, external and affiliate links, recruiting email inquiries, and a no-sale commitment.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Legal"
        title="Privacy Policy"
        lede="nikosoccer.football is a static site. It collects as little as it can. Last updated 21 December 2026."
      />
      <div className="prose legal-prose">
        <h2>What this site is</h2>
        <p>
          NikoSoccer (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) publishes Niko&apos;s recruiting
          profile, goalkeeper notes, and editorial pages on nikosoccer.football. There are no user
          accounts, no comment system, and no checkout on this site.
        </p>

        <h2>Cloudflare edge logs</h2>
        <p>
          The site is served through Cloudflare. Like most websites, Cloudflare may process standard
          technical logs such as IP address, browser type, requested URL, and time of visit. Those logs
          are used to deliver the site, keep it available, and protect it from abuse.
        </p>

        <h2>External links and affiliate clicks</h2>
        <p>
          If you follow a link to another website, that site may collect information under its own
          policy. When Niko Shop uses an affiliate link, the merchant may record that you arrived from
          this site so a commission can be attributed. nikosoccer.football does not receive your payment
          details from those merchants.
        </p>

        <h2>Recruiting email</h2>
        <p>
          Scholarship recruiting inquiries go to{" "}
          <a href={`mailto:${recruitingEmail}`}>{recruitingEmail}</a>. If you email that address, the
          message and the contact details you include are used to reply about recruiting. Do not send
          more personal information than the inquiry needs.
        </p>

        <h2>No sale of personal data</h2>
        <p>
          nikosoccer.football does not sell personal data. It does not run advertising profiles, and it
          does not ask visitors to create an account.
        </p>

        <h2>Contact</h2>
        <p>
          Privacy questions can go to <a href={`mailto:${recruitingEmail}`}>{recruitingEmail}</a>. See
          also the <Link href="/terms">Terms &amp; Conditions</Link>.
        </p>
      </div>
    </div>
  );
}
