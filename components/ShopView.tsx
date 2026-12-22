import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ShopCatalog } from "@/components/ShopCatalog";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { nikoShopCards } from "@/lib/nikoShop";

export function ShopView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.shop;

  return (
    <div className="wrap page">
      <PageHeader kicker={copy.kicker} title={copy.heading} lede={copy.lede} />
      <ShopCatalog products={nikoShopCards} locale={locale} />
      <aside className="disclosure shop-disclosure">
        <p className="kicker">{copy.disclosureKicker}</p>
        <p>
          {copy.disclosureBefore}
          <Link href="/terms/">{dict.terms}</Link>
          {copy.disclosureAnd}
          <Link href="/privacy/">{dict.privacy}</Link>
          {copy.disclosureAfter}
        </p>
      </aside>
    </div>
  );
}
