/**
 * Amazon Associates tracking IDs for NikoDynamo.
 *
 * Replace each placeholder with the Associates tag created for nikodynamo.com.
 * Leave a value empty to keep that marketplace hidden from the shop picker.
 *
 * Canada / United States currently use named placeholders so shop links
 * stay config-driven until the real IDs exist:
 *   NIKODYNAMO_CA_TAG  amazon.ca
 *   NIKODYNAMO_US_TAG  amazon.com
 *
 * EU keys (empty until each Associates tag is filled):
 *   NIKODYNAMO_UK_TAG  amazon.co.uk
 *   NIKODYNAMO_DE_TAG  amazon.de
 *   NIKODYNAMO_FR_TAG  amazon.fr
 *   NIKODYNAMO_ES_TAG  amazon.es
 *   NIKODYNAMO_IT_TAG  amazon.it
 */
export const NIKODYNAMO_CA_TAG = "NIKODYNAMO_CA_TAG";
export const NIKODYNAMO_US_TAG = "NIKODYNAMO_US_TAG";
export const NIKODYNAMO_UK_TAG = "";
export const NIKODYNAMO_DE_TAG = "";
export const NIKODYNAMO_FR_TAG = "";
export const NIKODYNAMO_ES_TAG = "";
export const NIKODYNAMO_IT_TAG = "";

export const AMAZON_SHOP_TAGS = {
  ca: NIKODYNAMO_CA_TAG,
  us: NIKODYNAMO_US_TAG,
  uk: NIKODYNAMO_UK_TAG,
  de: NIKODYNAMO_DE_TAG,
  fr: NIKODYNAMO_FR_TAG,
  es: NIKODYNAMO_ES_TAG,
  it: NIKODYNAMO_IT_TAG,
} as const;
