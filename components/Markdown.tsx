import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AMAZON_AFFILIATE_REL, isAmazonUsAffiliateHref } from "@/lib/amazonAffiliate";

function safeHref(href: string | undefined): string | null {
  if (!href) return null;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") {
      // Keep the unconfirmed US tag placeholder readable in draft HTML.
      if (href.includes("tag=<US_NIKO_TAG>") || href.includes("tag=%3CUS_NIKO_TAG%3E")) return href;
      return url.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function Markdown({ content }: { content: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const raw = typeof href === "string" ? href : undefined;
            const safe = safeHref(raw);
            if (!safe) return <span>{children}</span>;
            const visible = safe.replaceAll("%3CUS_NIKO_TAG%3E", "<US_NIKO_TAG>");
            const external = visible.startsWith("http");
            const amazonAffiliate = isAmazonUsAffiliateHref(visible);
            return (
              <a
                href={visible}
                {...(external
                  ? {
                      target: "_blank",
                      rel: amazonAffiliate ? AMAZON_AFFILIATE_REL : "noopener noreferrer",
                    }
                  : {})}
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const source = typeof src === "string" ? src : "";
            if (source.startsWith("/") || source.startsWith("https://")) {
              return <img src={source} alt={alt ?? ""} />;
            }
            return null;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export function Quiet({ children }: { children: ReactNode }) {
  return <p className="quiet">{children}</p>;
}
