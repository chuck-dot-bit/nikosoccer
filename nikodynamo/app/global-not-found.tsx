import type { Metadata } from "next";
import Link from "next/link";
import { RootDocument } from "@/components/RootDocument";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.notFound.title,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <div className="wrap page">
        <header className="page-head">
          <p className="kicker">404</p>
          <h1>{dict.notFound.title}</h1>
          <p className="lede">{dict.notFound.lede}</p>
        </header>
        <p>
          <Link className="cta" href="/">
            {dict.notFound.back}
          </Link>
        </p>
      </div>
    </RootDocument>
  );
}
