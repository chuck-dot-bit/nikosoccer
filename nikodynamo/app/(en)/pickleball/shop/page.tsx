import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pickleball Shop",
  description: "Pickleball paddles, balls, and court shoes.",
  path: "/pickleball/shop",
});

export default function Page() {
  return <ShopView locale="en" sport="pickleball" />;
}
