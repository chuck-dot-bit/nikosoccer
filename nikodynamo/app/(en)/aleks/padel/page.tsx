import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Padel",
  description: "Women's padel gear on AleksDynamo: rackets, court shoes, balls, and bags.",
  path: "/aleks/padel",
});

export default function AleksPadelPage() {
  return <AleksSportLanding sport="padel" />;
}
