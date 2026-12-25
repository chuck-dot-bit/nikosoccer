import {
  AMAZON_AFFILIATE_REL,
  splitAffiliateText,
} from "@/lib/amazonAffiliate";

export function AffiliateText({ path, text }: { path: string; text: string }) {
  const parts = splitAffiliateText(path, text);
  return (
    <>
      {parts.map((part, index) =>
        part.type === "text" ? (
          <span key={`${part.type}-${index}`}>{part.value}</span>
        ) : (
          <a
            key={`${part.id}-${index}`}
            href={part.href}
            target="_blank"
            rel={AMAZON_AFFILIATE_REL}
          >
            {part.value}
          </a>
        ),
      )}
    </>
  );
}
