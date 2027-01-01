import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Hockey Shop",
  description: "Hockey sticks, skates, helmets, gloves, goalie gear, and training aids on NikoDynamo.",
  path: "/hockey/shop",
});

export default function HockeyShopPage() {
  return <ShopView locale="en" sport="hockey" />;
}
