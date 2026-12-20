import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { productHref, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "A preview of goalkeeper gear. No prices and no affiliate links yet. Product slots are ready for when the shop opens.",
  openGraph: {
    title: "Shop",
    description:
      "A preview of goalkeeper gear. No prices and no affiliate links yet. Product slots are ready for when the shop opens.",
  },
};

export default function ShopPage() {
  return (
    <div className="wrap page">
      <PageHeader
        kicker="Gear"
        title="Shop"
        lede="Gloves, training kit, and tools for keepers. The cards below are empty slots, ready for affiliate products. Nothing here is for sale yet."
      />
      <aside className="disclosure">
        <p className="kicker">Affiliate disclosure</p>
        <p>
          nikosoccer plans to recommend goalkeeper gear through affiliate partnerships. If a product
          link is an affiliate link, we may earn a commission when you buy, at no extra cost to you.
          There are no prices and no affiliate links on this page yet.
        </p>
      </aside>
      <ul className="product-grid">
        {products.map((product) => {
          const href = productHref(product.href);
          return (
            <li key={product.id} className="product">
              <div className="slot-art" aria-hidden="true">
                Photo slot
              </div>
              <div className="product-body">
                <p className="kicker">{product.category}</p>
                <h2>{product.name}</h2>
                <p>{product.blurb}</p>
                {product.price ? <p className="price">{product.price}</p> : null}
                {href ? (
                  <a className="ig" href={href} target="_blank" rel="sponsored nofollow noopener noreferrer">
                    {product.merchant ? `View at ${product.merchant}` : "View product"}
                    <span className="sr"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="pill">Preview</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
