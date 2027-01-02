import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Training & Recovery",
  description: "Rebounders, recovery tools, and sport watches.",
  path: "/aleks/training",
});

export default function Page() {
  return <AleksSportLanding sport="training" />;
}
