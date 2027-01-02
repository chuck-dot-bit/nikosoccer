/**
 * Amazon Associates tracking IDs for Niko Shop.
 *
 * Fill a marketplace tag to show that country in the shop picker.
 * Leave a value empty to keep that marketplace hidden.
 *
 * EU keys (empty until Steve adds each Associates tag):
 *   AMAZON_UK_TAG  amazon.co.uk
 *   AMAZON_DE_TAG  amazon.de
 *   AMAZON_FR_TAG  amazon.fr
 *   AMAZON_ES_TAG  amazon.es
 *   AMAZON_IT_TAG  amazon.it
 */
export const AMAZON_CA_TAG = "nikosoccer20-20";
export const AMAZON_US_TAG = "nikosoccerusa-20";
export const AMAZON_UK_TAG = "nikodynamo-21";
export const AMAZON_DE_TAG = "nikodynamo00-21";
export const AMAZON_FR_TAG = "nikodynamo05-21";
export const AMAZON_ES_TAG = "nikodynamo0b-21";
export const AMAZON_IT_TAG = "nikodynamo0a5-21";

export const AMAZON_SHOP_TAGS = {
  ca: AMAZON_CA_TAG,
  us: AMAZON_US_TAG,
  uk: AMAZON_UK_TAG,
  de: AMAZON_DE_TAG,
  fr: AMAZON_FR_TAG,
  es: AMAZON_ES_TAG,
  it: AMAZON_IT_TAG,
} as const;
