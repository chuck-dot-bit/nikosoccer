import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Fitness & Home Gym",
  description: "Walking pads, bands, mats, and strength gear.",
  path: "/aleks/fitness",
});

export default function Page() {
  return <AleksSportLanding sport="fitness" />;
}
