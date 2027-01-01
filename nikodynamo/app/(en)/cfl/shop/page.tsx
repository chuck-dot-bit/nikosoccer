import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "CFL Football Shop",
  description: "Canadian-size footballs, training gear, protective gear, and fan jerseys on NikoDynamo.",
  path: "/cfl/shop",
});

export default function CflShopPage() {
  return <ShopView locale="en" sport="cfl" />;
}
