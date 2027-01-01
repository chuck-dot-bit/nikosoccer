import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Hockey Shop",
  description: "Women's hockey skates, gloves, pants, sticks, and training aids on AleksDynamo.",
  path: "/aleks/hockey/shop",
});

export default function AleksHockeyShopPage() {
  return <ShopView locale="en" audience="aleks" sport="hockey" />;
}
