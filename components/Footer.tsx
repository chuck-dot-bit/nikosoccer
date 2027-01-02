import Link from "next/link";
import { RecruitLink } from "@/components/RecruitLink";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { nav } from "@/lib/site";

const navKeys = {
  "/": "home",
  "/tips": "tips",
  "/brief": "brief",
  "/laughs": "laughs",
  "/sports-management": "sports",
  "/about": "about",
} as const;

const familySites = [
  { name: "SamchuckRisk", href: "https://samchuckrisk.com" },
  { name: "Moonbank", href: "https://moonbank.capital" },
  { name: "BreachStance", href: "https://breachstance.com" },
  { name: "Exhibit Cre8ive", href: "https://exhibitcre8ive.com" },
  { name: "NikoSoccer", href: "https://nikosoccer.football" },
  { name: "NikoDynamo", href: "https://nikodynamo.com" },
] as const;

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
          <p>
            Gear picks: <a href="https://nikodynamo.com/shop/">NikoDynamo</a>
          </p>
        </div>
      </div>
      <div className="wrap footer-sites">
        <p className="footer-sites-label">{dict.familySites}</p>
        <nav className="footer-sites-nav" aria-label={dict.familySites}>
          {familySites.map((site) => (
            <a key={site.href} href={site.href}>
              {site.name}
            </a>
          ))}
        </nav>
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
