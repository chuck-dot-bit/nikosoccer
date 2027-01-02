import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { aleksSportsNav, familySites, fitnessNav, nav, sportsNav } from "@/lib/site";

const navKeys = {
  "/": "home",
  "/shop": "shop",
  "/sports": "sports",
  "/fitness": "fitness",
  "/running": "running",
  "/training": "training",
  "/hockey": "hockey",
  "/cfl": "cfl",
  "/nfl": "nfl",
  "/lacrosse": "lacrosse",
  "/handball": "handball",
  "/rugby": "rugby",
  "/padel": "padel",
  "/pickleball": "pickleball",
  "/video": "video",
  "/tips": "tips",
  "/brief": "brief",
  "/laughs": "laughs",
  "/aleks": "aleks",
  "/about": "about",
} as const;

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">
            NikoDynamo<span>.com</span>
          </p>
          <p className="footer-line">{dict.footerLine}</p>
        </div>
        <nav className="footer-nav" aria-label={dict.footerNav}>
          {nav.map((item) => (
            <Link key={item.href} href={localizedHref(locale, item.href)}>
              {dict.nav[navKeys[item.href]]}
            </Link>
          ))}
          {sportsNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          {fitnessNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          {aleksSportsNav.map((item) => (
            <Link key={item.href} href={item.href}>
              Aleks {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-note">
          <p>{dict.amazonDisclosure}</p>
          <p>NikoDynamo is not affiliated with the NHL, CFL, NFL, NLL, PLL, IHF, EHF, World Rugby, Premier Padel, Garmin, or Google/Fitbit. League, team, and brand names are used only to describe gear categories.</p>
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
