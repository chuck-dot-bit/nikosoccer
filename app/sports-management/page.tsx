import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { revenueStreams } from "@/lib/sports";

const description =
  "How the sporting world makes money: a 16-point look at media rights, sponsorship, matchday, transfers, and the rest of the business, from Niko Samchuck.";

export const metadata: Metadata = pageMeta({
  title: "Sports Management",
  description,
  path: "/sports-management",
});

export default function SportsManagementPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="The business of the game"
        title="Sports Management"
        lede="Niko is interested in sports management, the business side of the game. These are sixteen ways the sporting world makes its money."
      />
      <ol className="money-grid">
        {revenueStreams.map((item, index) => (
          <li key={item.title}>
            <p className="idx" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
