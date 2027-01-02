/**
 * Amazon Associates tracking IDs for NikoDynamo.
 *
 * Canada, the United States, and the EU marketplaces use the approved Associates tags.
 * Leave an EU value empty to keep that marketplace hidden from the shop picker.
 *
 *   NIKODYNAMO_CA_TAG  amazon.ca
 *   NIKODYNAMO_US_TAG  amazon.com
 *   NIKODYNAMO_UK_TAG  amazon.co.uk
 *   NIKODYNAMO_DE_TAG  amazon.de
 *   NIKODYNAMO_FR_TAG  amazon.fr
 *   NIKODYNAMO_ES_TAG  amazon.es
 *   NIKODYNAMO_IT_TAG  amazon.it
 *
 * resolvedAmazonTag() never returns a placeholder or an empty string.
 * Empty or placeholder values fall back to the Canada / US tags below.
 */
export const NIKODYNAMO_CA_TAG = "nikosoccer20-20";
export const NIKODYNAMO_US_TAG = "nikodynamo-20";
export const NIKODYNAMO_UK_TAG = "nikodynamo-21";
export const NIKODYNAMO_DE_TAG = "nikodynamo00-21";
export const NIKODYNAMO_FR_TAG = "nikodynamo05-21";
export const NIKODYNAMO_ES_TAG = "nikodynamo0b-21";
export const NIKODYNAMO_IT_TAG = "nikodynamo0a5-21";

export const AMAZON_SHOP_TAGS = {
  ca: NIKODYNAMO_CA_TAG,
  us: NIKODYNAMO_US_TAG,
  uk: NIKODYNAMO_UK_TAG,
  de: NIKODYNAMO_DE_TAG,
  fr: NIKODYNAMO_FR_TAG,
  es: NIKODYNAMO_ES_TAG,
  it: NIKODYNAMO_IT_TAG,
} as const;

export type AmazonMarketplaceId = keyof typeof AMAZON_SHOP_TAGS;

const PLACEHOLDER_TAG = /^(NIKODYNAMO_[A-Z]+_TAG|<[^>]+>)$/;

export function isUsableAmazonTag(tag: string): boolean {
  const value = tag.trim();
  return value.length > 0 && !PLACEHOLDER_TAG.test(value);
}

export function resolvedAmazonTag(marketplaceId: AmazonMarketplaceId): string {
  const configured = AMAZON_SHOP_TAGS[marketplaceId].trim();
  if (isUsableAmazonTag(configured)) return configured;
  if (marketplaceId === "ca") {
    if (!isUsableAmazonTag(NIKODYNAMO_CA_TAG)) {
      throw new Error("Canada Amazon tag is missing");
    }
    return NIKODYNAMO_CA_TAG;
  }
  if (!isUsableAmazonTag(NIKODYNAMO_US_TAG)) {
    throw new Error("United States Amazon tag is missing");
  }
  return NIKODYNAMO_US_TAG;
}

export function marketplaceHasOwnTag(marketplaceId: AmazonMarketplaceId): boolean {
  return isUsableAmazonTag(AMAZON_SHOP_TAGS[marketplaceId]);
}
