import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Handball Shop",
  description: "Women's and unisex handball shoes, resin-free balls, protective shorts, and training aids on AleksDynamo.",
  path: "/aleks/handball/shop",
});

export default function AleksHandballShopPage() {
  return <ShopView locale="en" audience="aleks" sport="handball" />;
}
