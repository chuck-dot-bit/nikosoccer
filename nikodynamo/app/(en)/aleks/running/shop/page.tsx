import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Walking & Running Shop",
  description: "Shoes, hydration, and reflective gear.",
  path: "/aleks/running/shop",
});

export default function Page() {
  return <ShopView locale="en" audience="aleks" sport="running" />;
}
