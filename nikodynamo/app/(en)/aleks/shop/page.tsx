import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { aleksShopCopy } from "@/lib/aleksShopCopy";
import { pageMeta } from "@/lib/seo";

const copy = aleksShopCopy("en");

export const metadata: Metadata = pageMeta({
  title: copy.title,
  description: copy.description,
  path: "/aleks/shop",
  locale: "en",
  localizedPath: "/aleks/shop",
});

export default function AleksShopPage() {
  return <ShopView locale="en" audience="aleks" />;
}
