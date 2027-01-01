import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Sharp Keeper",
  robots: { index: false, follow: true },
  alternates: { canonical: "/brief" },
};

export default function NewsPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/brief/" />
      <div className="wrap page">
        <header className="page-head">
          <p className="kicker">The Sharp Keeper</p>
          <h1>Soccer notes moved</h1>
          <p className="lede">
            This page now lives at <Link href="/brief/">/brief/</Link>.
          </p>
        </header>
      </div>
    </>
  );
}
