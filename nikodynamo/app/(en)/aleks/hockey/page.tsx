import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Hockey",
  description: "Women's hockey gear on AleksDynamo: skates, gloves, pants, sticks, and training aids.",
  path: "/aleks/hockey",
});

export default function AleksHockeyPage() {
  return <AleksSportLanding sport="hockey" />;
}
