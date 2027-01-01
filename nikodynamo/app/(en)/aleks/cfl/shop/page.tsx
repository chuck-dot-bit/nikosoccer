import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo CFL Shop",
  description: "Women's-fit football gloves, Canadian football training gear, and women's apparel on AleksDynamo.",
  path: "/aleks/cfl/shop",
});

export default function AleksCflShopPage() {
  return <ShopView locale="en" audience="aleks" sport="cfl" />;
}
