import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Pickleball",
  description: "Paddles, balls, and court shoes for club and backyard play.",
  path: "/aleks/pickleball",
});

export default function Page() {
  return <AleksSportLanding sport="pickleball" />;
}
