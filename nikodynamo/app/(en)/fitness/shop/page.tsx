import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Fitness & Home Gym Shop",
  description: "Walking pads, treadmills, bands, mats, and home strength gear.",
  path: "/fitness/shop",
});

export default function Page() {
  return <ShopView locale="en" sport="fitness" />;
}
