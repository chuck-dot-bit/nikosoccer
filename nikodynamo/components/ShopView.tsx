import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ShopCatalog } from "@/components/ShopCatalog";
import { AMAZON_ASSOCIATE_DISCLOSURE } from "@/lib/amazonAffiliate";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import type { SportShopId } from "@/lib/shop";

const sportCopy: Record<SportShopId, { title: string; lede: string; aleksTitle: string; aleksLede: string }> = {
  hockey: {
    title: "Hockey Shop",
    lede: "Sticks, skates, helmets, gloves, goalie gear, training aids, and practice jerseys. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo Hockey",
    aleksLede: "Women's hockey skates, gloves, pants, sticks, and training aids. The Canada shop also lists a CSA and HECC certified ice hockey helmet. Choose a country, then open the matching Amazon listing.",
  },
  cfl: {
    title: "CFL Football Shop",
    lede: "Canadian-size footballs, training gear, protective gear, and fan jerseys. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo CFL Football",
    aleksLede: "Women's-fit football gloves, Canadian-size balls, training gear, and women's football apparel. Choose a country, then open the matching Amazon listing.",
  },
  nfl: {
    title: "NFL Football Shop",
    lede: "Footballs, receiver gloves, training equipment, protective gear, and football jerseys. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo NFL Football",
    aleksLede: "Women's-fit football gloves, training gear, protective gear, and women's football apparel. Choose a country, then open the matching Amazon listing.",
  },
  lacrosse: {
    title: "Lacrosse Shop",
    lede: "Field and box lacrosse sticks, gloves, arm guards, pads, goalie gear, balls, bags, and training aids. Helmets appear only when the listing states NOCSAE certification. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo Lacrosse",
    aleksLede: "Women's lacrosse sticks, goalie gloves, balls, bags, and training aids, plus women's lacrosse headgear and goggles. Choose a country, then open the matching Amazon listing.",
  },
  handball: {
    title: "Handball Shop",
    lede: "Goalkeeper padding, shorts, court shoes, handballs, resin-free training balls, goals, and training aids. Handball goalkeepers do not wear gloves. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo Handball",
    aleksLede: "Women's and unisex handball shoes, resin-free balls, protective shorts, and training aids. Choose a country, then open the matching Amazon listing.",
  },
  rugby: {
    title: "Rugby Shop",
    lede: "Rugby balls, scrum caps, mouthguards, boots, and tackle bags. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo Rugby",
    aleksLede: "Women's and unisex rugby balls, scrum caps, mouthguards, boots, and training bags. Choose a country, then open the matching Amazon listing.",
  },
  padel: {
    title: "Padel Shop",
    lede: "Padel rackets, balls, court shoes, and bags. Choose a country, then open the matching Amazon listing.",
    aleksTitle: "AleksDynamo Padel",
    aleksLede: "Women's padel rackets and court shoes, plus unisex balls and bags. Choose a country, then open the matching Amazon listing.",
  },
};

export function ShopView({
  locale,
  audience = "all",
  sport,
}: {
  locale: Locale;
  audience?: "all" | "aleks";
  sport?: SportShopId;
}) {
  const dict = getDictionary(locale);
  const copy = dict.shop;
  const aleks = audience === "aleks";
  const sportText = sport ? sportCopy[sport] : null;

  return (
    <div className={`wrap page${aleks ? " aleks-page" : ""}`}>
      <PageHeader
        kicker={aleks ? "AleksDynamo" : sport ? sport.toUpperCase() : copy.kicker}
        title={sportText ? (aleks ? sportText.aleksTitle : sportText.title) : aleks ? "AleksDynamo Shop" : copy.heading}
        lede={
          sportText
            ? aleks
              ? sportText.aleksLede
              : sportText.lede
            : aleks
              ? "Women's-game training gear, gloves, and kit from the NikoDynamo catalog. Choose a country, then open the matching Amazon listing."
              : copy.lede
        }
      />
      <p className="shop-associate-disclosure">{AMAZON_ASSOCIATE_DISCLOSURE}</p>
      <ShopCatalog locale={locale} audience={audience} sport={sport} />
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
