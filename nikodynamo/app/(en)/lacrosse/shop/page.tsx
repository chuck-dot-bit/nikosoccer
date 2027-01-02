import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Lacrosse Shop",
  description: "Field and box lacrosse sticks, gloves, pads, goalie gear, balls, bags, and training aids on NikoDynamo.",
  path: "/lacrosse/shop",
});

export default function LacrosseShopPage() {
  return <ShopView locale="en" sport="lacrosse" />;
}
