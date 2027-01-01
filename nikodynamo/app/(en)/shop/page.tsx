import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { getDictionary } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = pageMeta({
  title: dict.shop.title,
  description: dict.shop.description,
  path: "/shop",
  locale: "en",
  localizedPath: "/shop",
});

export default function ShopPage() {
  return <ShopView locale="en" />;
}
