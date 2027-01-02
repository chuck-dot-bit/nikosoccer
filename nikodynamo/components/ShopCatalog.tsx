"use client";

import { useEffect, useMemo, useState } from "react";
import { getDictionary, getShopNote } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import {
  enabledShopMarketplaces,
  marketplaceById,
  marketplaceDisplayHost,
  marketplaceForShopLanguage,
  readBrowserShopMarketplace,
  rememberShopMarketplace,
  shopCardsForAudience,
  shopFilters,
  sportCardsFor,
  sportFiltersFor,
  type ShopCard,
  type ShopFilter,
  type ShopMarketplaceId,
  type SportShopId,
} from "@/lib/shop";

function CategoryIcon({ category }: { category: string }) {
  const props = {
    width: 72,
    height: 72,
    viewBox: "0 0 72 72",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (category) {
    case "Gloves":
      return (
        <svg {...props}>
          <path d="M24 30V18.5a4.5 4.5 0 0 1 9 0V28" />
          <path d="M33 27V15.5a4.5 4.5 0 0 1 9 0V28" />
          <path d="M42 28V18a4.5 4.5 0 0 1 9 0v16" />
          <path d="M24 30v-6.5a4.5 4.5 0 0 0-9 0V40c0 10 7.2 17 18.5 17H42c8.4 0 14-5.4 14-13.5V34" />
          <path d="M24 40h18" />
        </svg>
      );
    case "Protection":
      return (
        <svg {...props}>
          <path d="M36 10 56 18v16c0 14.5-8.4 24.2-20 28-11.6-3.8-20-13.5-20-28V18Z" />
          <path d="M36 24v20" />
          <path d="M27 34h18" />
        </svg>
      );
    case "Grip & Care":
      return (
        <svg {...props}>
          <path d="M30 14h12v8H30z" />
          <path d="M27 22h18l3 10v24H24V32Z" />
          <path d="M32 40h8" />
          <path d="M32 48h8" />
          <path d="M48 18c6 2 9 6 9 11" />
        </svg>
      );
    case "Training Gear":
      return (
        <svg {...props}>
          <path d="M14 54V20h44v34" />
          <path d="M14 20h44" />
          <path d="M25 20v34" />
          <path d="M36 20v34" />
          <path d="M47 20v34" />
          <path d="M14 31h44" />
          <path d="M14 42h44" />
        </svg>
      );
    case "Helmets":
    case "Protective Gear":
      return (
        <svg {...props}>
          <path d="M36 10 56 18v16c0 14.5-8.4 24.2-20 28-11.6-3.8-20-13.5-20-28V18Z" />
          <path d="M36 24v20" />
          <path d="M27 34h18" />
        </svg>
      );
    case "Sticks":
      return (
        <svg {...props}>
          <path d="M22 58 48 14" />
          <path d="M42 18h12l-4 10H40Z" />
        </svg>
      );
    case "Skates":
      return (
        <svg {...props}>
          <path d="M18 28h28l8 10v8H22Z" />
          <path d="M16 50h40" />
          <path d="M22 50v6" />
          <path d="M48 50v6" />
        </svg>
      );
    case "Footballs":
      return (
        <svg {...props}>
          <ellipse cx="36" cy="36" rx="22" ry="14" transform="rotate(-28 36 36)" />
          <path d="M28 30h16" />
          <path d="M30 36h12" />
          <path d="M32 42h8" />
        </svg>
      );
    case "Boots & Bags":
      return (
        <svg {...props}>
          <path d="M16 42c0-8 6-14 16-14h8l10 8h8c4 0 6 3 6 7v7H16Z" />
          <path d="M24 28v8" />
          <path d="M32 26v10" />
          <path d="M22 50v6" />
          <path d="M34 50v6" />
          <path d="M48 50v6" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="36" cy="36" r="18" />
          <path d="M36 22v28" />
          <path d="M22 36h28" />
        </svg>
      );
  }
}

function ShopProductArt({ category, brand }: { category: string; brand: string }) {
  return (
    <div className="shop-art" aria-hidden="true">
      <CategoryIcon category={category} />
      <span className="shop-brand-badge">{brand}</span>
    </div>
  );
}

export function ShopCatalog({
  locale = "en",
  audience = "all",
  sport,
}: {
  locale?: Locale;
  audience?: "all" | "aleks";
  sport?: SportShopId;
}) {
  const copy = getDictionary(locale).shop;
  const dict = getDictionary(locale);
  const marketplaces = enabledShopMarketplaces();
  const [marketplaceId, setMarketplaceId] = useState<ShopMarketplaceId>(
    marketplaceForShopLanguage(locale) ?? "ca",
  );
  const [filter, setFilter] = useState<string>(sport ? "All" : audience === "aleks" ? "Women's" : "All");

  useEffect(() => {
    setMarketplaceId(readBrowserShopMarketplace(locale));
  }, [locale]);

  const marketplace = marketplaceById(marketplaceId);
  const products = useMemo(
    () => (sport ? sportCardsFor(marketplaceId, sport, audience) : shopCardsForAudience(marketplaceId, audience)),
    [audience, marketplaceId, sport],
  );
  const shown = useMemo(() => {
    if (filter === "All") return products;
    if (filter === "Women's") return products.filter((product) => product.aleks);
    return products.filter((product) => product.category === filter);
  }, [filter, products]);

  const filters = sport
    ? sportFiltersFor(sport, audience)
    : audience === "aleks"
      ? shopFilters.filter((item) => item !== "All")
      : [...shopFilters];

  function filterLabel(item: string) {
    return copy.filters[item as ShopFilter] ?? item;
  }

  function categoryLabel(category: string) {
    return copy.categories[category as keyof typeof copy.categories] ?? category;
  }

  function chooseMarketplace(next: ShopMarketplaceId) {
    rememberShopMarketplace(next);
    setMarketplaceId(next);
    setFilter(sport ? "All" : audience === "aleks" ? "Women's" : "All");
  }

  return (
    <>
      <div className="shop-country">
        <p className="shop-country-label" id="shop-country-label">
          {copy.countryLabel}
        </p>
        <div className="shop-filters" role="group" aria-labelledby="shop-country-label">
          {marketplaces.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={marketplaceId === item.id}
              onClick={() => chooseMarketplace(item.id)}
            >
              {copy.countries[item.id]}
            </button>
          ))}
        </div>
      </div>
      <p className="lede shop-marketplace-lede">{copy.ledeFor(marketplaceDisplayHost(marketplace.id))}</p>
      <div className="shop-filters" role="group" aria-label={copy.filterAria}>
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {filterLabel(item)}
          </button>
        ))}
      </div>
      <p className="shop-count" aria-live="polite">
        {copy.count(shown.length, filter === "All" ? null : filterLabel(filter))}
      </p>
      <ul className="product-grid">
        {shown.map((product: ShopCard) => (
          <li key={product.id} className="product">
            <ShopProductArt category={product.category} brand={product.brand} />
            <div className="product-body">
              <p className="kicker">
                {categoryLabel(product.category)} · {product.brand}
              </p>
              <h2>{product.name}</h2>
              {product.youth ? <p className="shop-youth">{copy.youth}</p> : null}
              <p>{getShopNote(locale, product.id, product.why_we_recommend)}</p>
              <a
                className="shop-amazon-link"
                href={product.href}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                {copy.ctaFor(marketplaceDisplayHost(marketplace.id))}
                <span className="sr">{dict.opensNewTab}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
