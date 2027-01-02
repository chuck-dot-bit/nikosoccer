import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Rugby Shop",
  description: "Rugby balls, scrum caps, mouthguards, boots, and tackle bags on NikoDynamo.",
  path: "/rugby/shop",
});

export default function RugbyShopPage() {
  return <ShopView locale="en" sport="rugby" />;
}
