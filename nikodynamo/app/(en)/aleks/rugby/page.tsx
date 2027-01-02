import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Rugby",
  description: "Women's rugby gear on AleksDynamo: balls, scrum caps, mouthguards, boots, and tackle bags.",
  path: "/aleks/rugby",
});

export default function AleksRugbyPage() {
  return <AleksSportLanding sport="rugby" />;
}
