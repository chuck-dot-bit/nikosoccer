import Link from "next/link";
import { RecruitLink } from "@/components/RecruitLink";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { nav } from "@/lib/site";

const navKeys = {
  "/": "home",
  "/tips": "tips",
  "/brief": "brief",
  "/bets": "bets",
  "/laughs": "laughs",
  "/sports-management": "sports",
  "/shop": "shop",
  "/about": "about",
} as const;

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">
            nikosoccer<span>.football</span>
          </p>
          <p className="footer-line">{dict.footerLine}</p>
        </div>
        <nav className="footer-nav" aria-label={dict.footerNav}>
          {nav.map((item) => (
            <Link key={item.href} href={localizedHref(locale, item.href)}>
              {dict.nav[navKeys[item.href]]}
            </Link>
          ))}
        </nav>
        <div className="footer-note">
          <RecruitLink locale={locale} />
          <p>{dict.amazonDisclosure}</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>{dict.copyright}</p>
        <nav className="footer-legal" aria-label={dict.legalNav}>
          <Link href="/terms/">{dict.terms}</Link>
          <Link href="/privacy/">{dict.privacy}</Link>
        </nav>
      </div>
    </footer>
  );
}
