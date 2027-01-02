import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Lacrosse Shop",
  description: "Women's lacrosse sticks, headgear, goggles, and training gear on AleksDynamo.",
  path: "/aleks/lacrosse/shop",
});

export default function AleksLacrosseShopPage() {
  return <ShopView locale="en" audience="aleks" sport="lacrosse" />;
}
