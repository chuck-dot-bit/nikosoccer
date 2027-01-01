import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo CFL Football",
  description: "Women's Canadian football gear on AleksDynamo: gloves, training gear, and women's football apparel.",
  path: "/aleks/cfl",
});

export default function AleksCflPage() {
  return <AleksSportLanding sport="cfl" />;
}
