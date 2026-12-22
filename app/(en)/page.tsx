import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { getDictionary } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = {
  ...pageMeta({
    title: dict.home.title,
    description: dict.home.description,
    path: "/",
    locale: "en",
    localizedPath: "/",
  }),
  title: { absolute: dict.home.title },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
