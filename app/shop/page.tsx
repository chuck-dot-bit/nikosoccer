import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ShopCatalog } from "@/components/ShopCatalog";
import { nikoShopCards } from "@/lib/nikoShop";
import { pageMeta } from "@/lib/seo";

const description =
  "Goalkeeper gear on Niko Shop, with Amazon.ca affiliate links. As an Amazon Associate, nikosoccer.football earns from qualifying purchases.";

export const metadata: Metadata = pageMeta({
  title: "Niko Shop",
  description,
  path: "/shop",
});

export default function ShopPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Gear"
        title="Niko Shop"
        lede="Gloves, protection, grip care, training gear, boots, and bags for keepers. Each card opens the matching Amazon.ca listing."
      />
      <ShopCatalog products={nikoShopCards} />
      <aside className="disclosure shop-disclosure">
        <p className="kicker">Affiliate disclosure</p>
        <p>
          As an Amazon Associate, we earn from qualifying purchases. See the{" "}
          <Link href="/terms">Terms &amp; Conditions</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </aside>
    </div>
  );
}
