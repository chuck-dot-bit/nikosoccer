import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Rugby Shop",
  description: "Women's and unisex rugby balls, scrum caps, mouthguards, boots, and tackle bags on AleksDynamo.",
  path: "/aleks/rugby/shop",
});

export default function AleksRugbyShopPage() {
  return <ShopView locale="en" audience="aleks" sport="rugby" />;
}
