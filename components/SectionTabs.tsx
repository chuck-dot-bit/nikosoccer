import Link from "next/link";

const tabs = [
  { href: "/brief", label: "Soccer" },
  { href: "/bets", label: "Bets" },
  { href: "/laughs", label: "Laughs" },
] as const;

export function SectionTabs({ current }: { current: "/brief" | "/bets" | "/laughs" }) {
  return (
    <nav className="brief-filters" aria-label="The Sharp Keeper sections">
      {tabs.map((tab) => (
        <Link key={tab.href} href={tab.href} aria-current={current === tab.href ? "page" : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
