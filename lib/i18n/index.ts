import { de } from "@/lib/i18n/de";
import { en } from "@/lib/i18n/en";
import { es } from "@/lib/i18n/es";
import { fr } from "@/lib/i18n/fr";
import { it } from "@/lib/i18n/it";
import { nl } from "@/lib/i18n/nl";
import { pl } from "@/lib/i18n/pl";
import { sv } from "@/lib/i18n/sv";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  fr,
  de,
  es,
  it,
  nl,
  pl,
  sv,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
