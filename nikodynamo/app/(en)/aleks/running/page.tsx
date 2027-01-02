import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Walking & Running",
  description: "Shoes, hydration, and reflective gear.",
  path: "/aleks/running",
});

export default function Page() {
  return <AleksSportLanding sport="running" />;
}
