import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ShopCatalog } from "@/components/ShopCatalog";
import { nikoShopCards } from "@/lib/nikoShop";
import { pageMeta } from "@/lib/seo";

const description =
  "Catalog preview of goalkeeper gear on Niko Shop. Product cards are a live layout preview. Store links are not active yet.";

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
        lede="Gloves, protection, grip care, training gear, boots, and bags for keepers. Browse the catalog preview below."
      />
      <aside className="shop-preview-banner">
        <p className="kicker">Catalog Preview</p>
        <p>
          Catalog Preview — Affiliate store links are activating soon. Product cards below are a live
          layout preview and store buttons are not yet active.
        </p>
      </aside>
      <ShopCatalog products={nikoShopCards} />
      <aside className="disclosure shop-disclosure">
        <p className="kicker">Affiliate disclosure</p>
        <p>
          Niko Shop is a catalog preview. Store buttons are not active, and this page does not send you
          to a merchant checkout. When a product link becomes an affiliate link, nikosoccer.football may
          earn a commission if you buy through that link, at no extra cost to you. See the{" "}
          <Link href="/terms">Terms &amp; Conditions</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </aside>
    </div>
  );
}
