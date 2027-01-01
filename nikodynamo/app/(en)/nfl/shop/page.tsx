import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "NFL Football Shop",
  description: "NFL footballs, receiver gloves, training equipment, protective gear, and jerseys on NikoDynamo.",
  path: "/nfl/shop",
});

export default function NflShopPage() {
  return <ShopView locale="en" sport="nfl" />;
}
