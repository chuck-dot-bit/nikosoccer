import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AMAZON_AFFILIATE_REL, isAmazonUsAffiliateHref } from "@/lib/amazonAffiliate";

function safeHref(href: string | undefined): string | null {
  if (!href) return null;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") {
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
            const external = safe.startsWith("http");
            const amazonAffiliate = isAmazonUsAffiliateHref(safe);
            return (
              <a
                href={safe}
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
