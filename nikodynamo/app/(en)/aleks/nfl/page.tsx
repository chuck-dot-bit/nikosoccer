import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo NFL Football",
  description: "Women's NFL football gear on AleksDynamo: gloves, training gear, and women's football apparel.",
  path: "/aleks/nfl",
});

export default function AleksNflPage() {
  return <AleksSportLanding sport="nfl" />;
}
