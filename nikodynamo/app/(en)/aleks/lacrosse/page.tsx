import type { Metadata } from "next";
import { AleksSportLanding } from "@/components/AleksSportLanding";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AleksDynamo Lacrosse",
  description: "Women's lacrosse gear on AleksDynamo: sticks, headgear, goggles, goalie gloves, and training aids.",
  path: "/aleks/lacrosse",
});

export default function AleksLacrossePage() {
  return <AleksSportLanding sport="lacrosse" />;
}
