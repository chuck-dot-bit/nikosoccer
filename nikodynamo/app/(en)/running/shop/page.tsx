import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Walking & Running Shop",
  description: "Walking shoes, running shoes, hydration, and reflective gear.",
  path: "/running/shop",
});

export default function Page() {
  return <ShopView locale="en" sport="running" />;
}
