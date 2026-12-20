"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, tabNav, type NavIcon } from "@/lib/site";

function current(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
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
    case "home":
      return (
        <svg {...props}>
          <path d="M4 11.2 12 4l8 7.2V20H4Z" />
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
    case "shop":
      return (
        <svg {...props}>
          <path d="M6.5 8h11l-.8 11h-9.4Z" />
          <path d="M9 8V6.8A3 3 0 0 1 12 4a3 3 0 0 1 3 2.8V8" />
        </svg>
      );
    case "about":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M6 19.2c.8-2.6 3-4 6-4s5.2 1.4 6 4" />
        </svg>
      );
    case "business":
      return (
        <svg {...props}>
          <path d="M4 19V11M9.5 19V6M15 19v-8M20.5 19H3.5" />
        </svg>
      );
    case "bets":
      return (
        <svg {...props}>
          <path d="M5 7h14v10H5Z" />
          <path d="M8 12h3M13 12h3" />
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
  }
}

export function Header() {
  const pathname = usePathname();

  return (
    <>
      <header className="site-header">
        <div className="wrap header-bar">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              1
            </span>
            <span className="brand-text">
              <span className="brand-name">Niko</span>
              <span className="brand-role">Goalkeeper</span>
            </span>
          </Link>
          <nav className="nav-desktop" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <nav className="tabbar" aria-label="Primary">
        {tabNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current(pathname, item.href) ? "page" : undefined}
          >
            <Icon name={item.icon} />
            {item.tab}
          </Link>
        ))}
      </nav>
    </>
  );
}
