import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Fitness & Home Gym Shop",
  description: "Walking pads, bands, mats, and strength gear.",
  path: "/aleks/fitness/shop",
});

export default function Page() {
  return <ShopView locale="en" audience="aleks" sport="fitness" />;
}
