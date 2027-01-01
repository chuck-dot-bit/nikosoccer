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
import notesEn from "@/data/shopNotes/en.json";
import notesFr from "@/data/shopNotes/fr.json";
import notesDe from "@/data/shopNotes/de.json";
import notesEs from "@/data/shopNotes/es.json";
import notesIt from "@/data/shopNotes/it.json";
import notesNl from "@/data/shopNotes/nl.json";
import notesPl from "@/data/shopNotes/pl.json";
import notesSv from "@/data/shopNotes/sv.json";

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

const shopNotes: Record<Locale, Record<string, string>> = {
  en: notesEn,
  fr: notesFr,
  de: notesDe,
  es: notesEs,
  it: notesIt,
  nl: notesNl,
  pl: notesPl,
  sv: notesSv,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getShopNote(locale: Locale, productId: string, fallback: string): string {
  return shopNotes[locale][productId] ?? shopNotes.en[productId] ?? fallback;
}

export type { Dictionary };
