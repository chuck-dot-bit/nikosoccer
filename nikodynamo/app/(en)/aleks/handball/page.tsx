import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Handball",
  description: "Women's handball gear on AleksDynamo: court shoes, resin-free balls, protective shorts, and training aids.",
  path: "/aleks/handball",
});

export default function AleksHandballPage() {
  return <AleksSportLanding sport="handball" />;
}
