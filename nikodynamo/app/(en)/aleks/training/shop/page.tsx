import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Training & Recovery Shop",
  description: "Rebounders, recovery tools, and sport watches.",
  path: "/aleks/training/shop",
});

export default function Page() {
  return <ShopView locale="en" audience="aleks" sport="training" />;
}
