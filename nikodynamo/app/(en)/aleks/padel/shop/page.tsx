import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Padel Shop",
  description: "Women's padel rackets and court shoes, plus balls and bags on AleksDynamo.",
  path: "/aleks/padel/shop",
});

export default function AleksPadelShopPage() {
  return <ShopView locale="en" audience="aleks" sport="padel" />;
}
