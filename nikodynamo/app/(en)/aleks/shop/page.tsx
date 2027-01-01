import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Shop",
  description:
    "Women's-game training gear on AleksDynamo, with Amazon affiliate links. As an Amazon Associate I earn from qualifying purchases.",
  path: "/aleks/shop",
});

export default function AleksShopPage() {
  return <ShopView locale="en" audience="aleks" />;
}
