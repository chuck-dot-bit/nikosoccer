import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Pickleball Shop",
  description: "Paddles, balls, and court shoes for club and backyard play.",
  path: "/aleks/pickleball/shop",
});

export default function Page() {
  return <ShopView locale="en" audience="aleks" sport="pickleball" />;
}
