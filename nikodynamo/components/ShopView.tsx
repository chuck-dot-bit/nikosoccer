import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ShopCatalog } from "@/components/ShopCatalog";
import { AMAZON_ASSOCIATE_DISCLOSURE } from "@/lib/amazonAffiliate";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

export function ShopView({
  locale,
  audience = "all",
}: {
  locale: Locale;
  audience?: "all" | "aleks";
}) {
  const dict = getDictionary(locale);
  const copy = dict.shop;
  const aleks = audience === "aleks";

  return (
    <div className={`wrap page${aleks ? " aleks-page" : ""}`}>
      <PageHeader
        kicker={aleks ? "AleksDynamo" : copy.kicker}
        title={aleks ? "AleksDynamo Shop" : copy.heading}
        lede={
          aleks
            ? "Women's-game training gear, gloves, and kit from the NikoDynamo catalog. Choose a country, then open the matching Amazon listing."
            : copy.lede
        }
      />
      <p className="shop-associate-disclosure">{AMAZON_ASSOCIATE_DISCLOSURE}</p>
      <ShopCatalog locale={locale} audience={audience} />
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
