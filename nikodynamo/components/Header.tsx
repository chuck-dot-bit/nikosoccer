"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary } from "@/lib/i18n";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { nav, tabNav, type NavIcon } from "@/lib/site";

function current(pathname: string, href: string): boolean {
  const path = pathname.endsWith("/") && pathname !== "/" ? pathname : `${pathname}/`;
  const target = href.endsWith("/") ? href : `${href}/`;
  if (target === "/") return pathname === "/" || pathname === "";
  if (/^\/(fr|de|es|it|nl|pl|sv)\/$/.test(target)) return path === target;
  return path === target || path.startsWith(target);
}

function Icon({ name }: { name: NavIcon }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "shop":
      return (
        <svg {...props}>
          <path d="M6.5 8h11l-.8 11h-9.4Z" />
          <path d="M9 8V6.8A3 3 0 0 1 12 4a3 3 0 0 1 3 2.8V8" />
        </svg>
      );
    case "video":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="12" height="12" rx="1.5" />
          <path d="m16 10 4-2v8l-4-2Z" />
        </svg>
      );
    case "tips":
      return (
        <svg {...props}>
          <path d="M6 4.5h9.5A2.5 2.5 0 0 1 18 7v12.5H8.5A2.5 2.5 0 0 0 6 22Z" />
          <path d="M6 4.5A2.5 2.5 0 0 1 8.5 7H18" />
        </svg>
      );
    case "news":
      return (
        <svg {...props}>
          <path d="M5 5h11v14H5Z" />
          <path d="M16 8h3v11H8" />
          <path d="M8 9h5M8 12.5h5M8 16h3" />
        </svg>
      );
    case "laughs":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 14.2c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" />
          <path d="M9 10h.01M15 10h.01" />
        </svg>
      );
    case "aleks":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M6 19.2c.8-2.6 3-4 6-4s5.2 1.4 6 4" />
        </svg>
      );
    case "about":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M4 11.2 12 4l8 7.2V20H4Z" />
        </svg>
      );
  }
}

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

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dict = getDictionary(locale);

  return (
    <>
      <header className="site-header">
        <div className="wrap header-bar">
          <Link href={localizedHref(locale, "/")} className="brand">
            <span className="brand-mark" aria-hidden="true">
              ND
            </span>
            <span className="brand-text">
              <span className="brand-name">NikoDynamo</span>
              <span className="brand-role">{dict.brandRole}</span>
            </span>
          </Link>
          <nav className="nav-desktop" aria-label={dict.primaryNav}>
            {nav.map((item) => {
              const href = localizedHref(locale, item.href);
              const key = navKeys[item.href];
              return (
                <Link key={item.href} href={href} aria-current={current(pathname, href) ? "page" : undefined}>
                  {dict.nav[key]}
                </Link>
              );
            })}
          </nav>
          <LanguageSwitcher locale={locale} />
        </div>
      </header>
      <nav className="tabbar" aria-label={dict.primaryNav}>
        {tabNav.map((item) => {
          const href = localizedHref(locale, item.href);
          const key = navKeys[item.href];
          return (
            <Link key={item.href} href={href} aria-current={current(pathname, href) ? "page" : undefined}>
              <Icon name={item.icon} />
              {dict.tab[key as keyof typeof dict.tab]}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
