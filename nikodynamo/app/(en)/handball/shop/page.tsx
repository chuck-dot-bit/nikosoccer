import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Handball Shop",
  description: "Handball goalkeeper padding, shorts, court shoes, balls, resin-free training balls, goals, and training aids on NikoDynamo.",
  path: "/handball/shop",
});

export default function HandballShopPage() {
  return <ShopView locale="en" sport="handball" />;
}
