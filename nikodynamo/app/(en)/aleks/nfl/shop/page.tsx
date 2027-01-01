import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo NFL Shop",
  description: "Women's-fit football gloves, training gear, and women's football apparel on AleksDynamo.",
  path: "/aleks/nfl/shop",
});

export default function AleksNflShopPage() {
  return <ShopView locale="en" audience="aleks" sport="nfl" />;
}
