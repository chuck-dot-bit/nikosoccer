import type { Locale } from "@/lib/i18n/config";

const copy: Record<Locale, { title: string; description: string; lede: string }> = {
  en: {
    title: "AleksDynamo Shop",
    description:
      "Women's-game training gear on AleksDynamo, with Amazon affiliate links. As an Amazon Associate I earn from qualifying purchases.",
    lede: "Women's-game training gear, gloves, and kit from the NikoDynamo catalog. Choose a country, then open the matching Amazon listing.",
  },
  fr: {
    title: "Boutique AleksDynamo",
    description:
      "Équipement d'entraînement pour le jeu féminin sur AleksDynamo, avec des liens d'affiliation Amazon.",
    lede: "Équipement d'entraînement, gants et tenues pour le jeu féminin. Choisissez un pays, puis ouvrez l'annonce Amazon correspondante.",
  },
  de: {
    title: "AleksDynamo Shop",
    description: "Trainingsausrüstung für das Frauenspiel bei AleksDynamo, mit Amazon-Partnerlinks.",
    lede: "Trainingsausrüstung, Handschuhe und Ausstattung für das Frauenspiel. Wählen Sie ein Land und öffnen Sie dann das passende Amazon-Angebot.",
  },
  es: {
    title: "Tienda AleksDynamo",
    description: "Material de entrenamiento para el juego femenino en AleksDynamo, con enlaces de afiliado de Amazon.",
    lede: "Material de entrenamiento, guantes y equipación para el juego femenino. Elige un país y abre el anuncio de Amazon correspondiente.",
  },
  it: {
    title: "Negozio AleksDynamo",
    description: "Attrezzatura da allenamento per il gioco femminile su AleksDynamo, con link di affiliazione Amazon.",
    lede: "Attrezzatura da allenamento, guanti e kit per il gioco femminile. Scegli un paese, poi apri l'inserzione Amazon corrispondente.",
  },
  nl: {
    title: "AleksDynamo-winkel",
    description: "Trainingsmateriaal voor het vrouwenspel op AleksDynamo, met Amazon-affiliatelinks.",
    lede: "Trainingsmateriaal, handschoenen en tenue voor het vrouwenspel. Kies een land en open daarna de bijbehorende Amazon-vermelding.",
  },
  pl: {
    title: "Sklep AleksDynamo",
    description: "Sprzęt treningowy do gry kobiet w AleksDynamo, z linkami partnerskimi Amazon.",
    lede: "Sprzęt treningowy, rękawice i strój do gry kobiet. Wybierz kraj, a potem otwórz odpowiednią ofertę Amazon.",
  },
  sv: {
    title: "AleksDynamo-butik",
    description: "Träningsutrustning för damspel på AleksDynamo, med Amazon-affiliatelänkar.",
    lede: "Träningsutrustning, handskar och ställ för damspel. Välj ett land och öppna sedan motsvarande Amazon-annons.",
  },
};

export function aleksShopCopy(locale: Locale) {
  return copy[locale];
}
