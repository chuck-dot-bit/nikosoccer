import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Padel Shop",
  description: "Padel rackets, balls, court shoes, and bags on NikoDynamo.",
  path: "/padel/shop",
});

export default function PadelShopPage() {
  return <ShopView locale="en" sport="padel" />;
}
