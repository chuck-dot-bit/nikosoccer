import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { getDictionary } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = {
  ...pageMeta({
    title: dict.about.title,
    description: dict.about.description,
    path: "/about",
    locale: "en",
    localizedPath: "/about",
  }),
  title: { absolute: dict.about.title },
  authors: [{ name: "Niko" }],
  creator: "Niko",
  keywords: [
    "Niko",
    "goalkeeper",
    "Class of 2027",
    "Vancouver",
    "Sir Charles Tupper",
    "ICSF Columbus Roma",
    "soccer recruiting",
  ],
  openGraph: {
    title: dict.about.title,
    description: dict.about.description,
    url: "/about",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Niko, goalkeeper, Class of 2027",
      },
    ],
  },
};

export default function AboutPage() {
  return <AboutView locale="en" />;
}
