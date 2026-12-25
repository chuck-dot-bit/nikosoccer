/**
 * US Amazon.com Associates tracking ID for nikosoccer.football.
 *
 * PLACEHOLDER: `<US_NIKO_TAG>` is unconfirmed. `nikosoccer20-20` was registered
 * on Amazon.ca and must not be reused on amazon.com links. Replace this
 * constant with the verified US tag from Associates Central
 * (affiliate-program.amazon.com) before publishing.
 */
export const US_NIKO_TAG = "<US_NIKO_TAG>";

export const AMAZON_ASSOCIATE_DISCLOSURE =
  "As an Amazon Associate I earn from qualifying purchases.";

export const AMAZON_AFFILIATE_REL = "sponsored nofollow noopener";

export type AffiliatePlacement = {
  id: string;
  path: string;
  sentence: string;
  anchor: string;
  asin: string;
};

export function amazonUsHref(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${US_NIKO_TAG}`;
}

export function isAmazonUsAffiliateHref(href: string): boolean {
  try {
    const url = new URL(href);
    return url.protocol === "https:" && url.hostname === "www.amazon.com" && url.pathname.startsWith("/dp/");
  } catch {
    return false;
  }
}

/** Section 1c placements N1–N21. Sentences are the live article wording. */
export const affiliatePlacements: AffiliatePlacement[] = [
  {
    id: "N1",
    path: "/tips/set-position",
    sentence: "Weight on the front half of the foot, heels light, knees bent.",
    anchor: "front half of the foot",
    asin: "B08JPLF8PD",
  },
  {
    id: "N2",
    path: "/tips/set-position",
    sentence: "Hands glued to the thighs have to travel before they can catch.",
    anchor: "Hands",
    asin: "B08FWHRCKX",
  },
  {
    id: "N3",
    path: "/tips/set-position",
    sentence: "A server stands 8 to 12 yards out with a pile of balls.",
    anchor: "pile of balls",
    asin: "B0F6GXVC6T",
  },
  {
    id: "N4",
    path: "/tips/diving",
    sentence: "Warm up the hips, groins, shoulders, and wrists before diving work.",
    anchor: "hips, groins, shoulders",
    asin: "B07R631MJV",
  },
  {
    id: "N5",
    path: "/tips/diving",
    sentence: "Land on the side of the hip and the shoulder, not on a straight elbow pointed at the turf.",
    anchor: "side of the hip",
    asin: "B07R43SDQR",
  },
  {
    id: "N6",
    path: "/tips/diving",
    sentence: "The forearm, the side of the thigh, and the hip take the ground.",
    anchor: "forearm",
    asin: "B07R631MJV",
  },
  {
    id: "N7",
    path: "/tips/diving",
    sentence: "In a one-v-one, the dive is the last action, not the first.",
    anchor: "dive",
    asin: "B0H9ZPKDCL",
  },
  {
    id: "N8",
    path: "/tips/diving",
    sentence: "On a penalty, pick the plan before the whistle.",
    anchor: "penalty",
    asin: "B0CSFWKDGY",
  },
  {
    id: "N9",
    path: "/tips/diving",
    sentence: "Work only the hands: top hand over, bottom hand through, ball into the chest.",
    anchor: "hands",
    asin: "B01D1SB6MS",
  },
  {
    id: "N10",
    path: "/tips/distribution",
    sentence:
      "Put two teammates, or two cones with a partner beside them, wide left and wide right, around 30 to 40 yards away.",
    anchor: "two cones",
    asin: "B08SKBH8DM",
  },
  {
    id: "N11",
    path: "/tips/distribution",
    sentence:
      "A simple picture: a short approach from slightly to the side, the plant foot next to the ball, and a firm strike through the lower half with the laces.",
    anchor: "firm strike through the lower half with the laces",
    asin: "B0FWWG72F8",
  },
  {
    id: "N12",
    path: "/tips/distribution",
    sentence: "In wind, or with a wet ball, shorten the idea.",
    anchor: "wet ball",
    asin: "B00F4F3TLI",
  },
  {
    id: "N13",
    path: "/brief/alisson-wins-november-save-of-the-month-for-his-stop-on-tzolis",
    sentence:
      "That's the kind of save that comes down to set position, fast feet and a strong wrist, because low shots across goal give you almost no time.",
    anchor: "set position",
    asin: "B08JPLF8PD",
  },
  {
    id: "N14",
    path: "/brief/arsenal-fight-back-twice-to-hold-manchester-city-2-2-and-keep-their-six-point-lead",
    sentence:
      "My takeaway: claiming crosses is one of the hardest parts of goalkeeping, and a corner that isn't dealt with can undo a lead in seconds.",
    anchor: "claiming crosses",
    asin: "B0GPQBYQQH",
  },
  {
    id: "N15",
    path: "/brief/robin-roefs-keeps-sunderland-ahead-in-a-wild-tyne-wear-derby",
    sentence:
      "My takeaway: when your team is defending a one-goal lead under pressure, the keeper has to be calm and reliable, especially on crosses and second balls.",
    anchor: "crosses",
    asin: "B0GPQBYQQH",
  },
  {
    id: "N16",
    path: "/brief/arsenal-open-six-point-christmas-lead-as-man-united-hit-rock-bottom",
    sentence:
      "Stay loud, keep your footing sharp on wet turf, and settle your defenders before one mistake snowballs into two.",
    anchor: "footing sharp on wet turf",
    asin: "B08JPLF8PD",
  },
  {
    id: "N17",
    path: "/brief/dean-henderson-stands-tall-as-palace-beat-manchester-united-2-1",
    sentence: "A classic 1v1: the keeper closes the angle and the striker rushes it.",
    anchor: "1v1",
    asin: "B0H9ZPKDCL",
  },
  {
    id: "N18",
    path: "/brief/edwards-saves-a-muller-penalty-but-the-whitecaps-roar-back-to-beat-san-jose-4-2",
    sentence:
      "My takeaway: a penalty save is a huge momentum swing, but it only matters if your team holds on to it.",
    anchor: "penalty save",
    asin: "B0CSFWKDGY",
  },
  {
    id: "N19",
    path: "/brief/haaland-double-closes-title-gap-as-donnarumma-error-tests-city-s-nerve",
    sentence:
      "Scan your passing options before the ball arrives, commit to the simple play, and if pressure closes in, clear it",
    anchor: "passing options",
    asin: "B0FWWG72F8",
  },
  {
    id: "N20",
    path: "/brief/suzuki-stands-tall-as-10-man-aston-villa-blank-chelsea-2-0",
    sentence: "Hold your ground, claim your space early, and keep your eyes on the ball through traffic.",
    anchor: "claim your space",
    asin: "B07HHWVG7Q",
  },
  {
    id: "N21",
    path: "/brief/whitecaps-lift-first-mls-cup-at-bc-place-in-a-1-0-goalkeepers-clinic",
    sentence:
      "including a one-handed diving stop in the 26th minute and a point-blank denial of Tristan Blackmon's header",
    anchor: "one-handed diving stop",
    asin: "B08FWHRCKX",
  },
];

const placementsByPath = new Map<string, AffiliatePlacement[]>();
for (const placement of affiliatePlacements) {
  const list = placementsByPath.get(placement.path) ?? [];
  list.push(placement);
  placementsByPath.set(placement.path, list);
}

export function placementsFor(path: string): AffiliatePlacement[] {
  return placementsByPath.get(path) ?? [];
}

export function articleHasAffiliateLinks(path: string): boolean {
  return placementsFor(path).length > 0;
}

function locateAnchor(haystack: string, placement: AffiliatePlacement): number {
  const sentenceIndex = haystack.indexOf(placement.sentence);
  if (sentenceIndex === -1) {
    throw new Error(`Affiliate placement ${placement.id} sentence not found on ${placement.path}`);
  }
  if (haystack.indexOf(placement.sentence, sentenceIndex + 1) !== -1) {
    throw new Error(`Affiliate placement ${placement.id} sentence is not unique on ${placement.path}`);
  }
  const anchorIndex = placement.sentence.indexOf(placement.anchor);
  if (anchorIndex === -1) {
    throw new Error(`Affiliate placement ${placement.id} anchor is missing from its sentence`);
  }
  return sentenceIndex + anchorIndex;
}

export function applyMarkdownAffiliateLinks(path: string, content: string): string {
  const placements = placementsFor(path);
  if (placements.length === 0) return content;

  const replacements = placements
    .map((placement) => ({
      placement,
      index: locateAnchor(content, placement),
    }))
    .sort((a, b) => b.index - a.index);

  let next = content;
  for (const { placement, index } of replacements) {
    const href = amazonUsHref(placement.asin);
    const linked = `[${placement.anchor}](${href})`;
    next = next.slice(0, index) + linked + next.slice(index + placement.anchor.length);
  }
  return next;
}

export type AffiliateTextPart =
  | { type: "text"; value: string }
  | { type: "link"; value: string; href: string; id: string };

export function splitAffiliateText(path: string, text: string): AffiliateTextPart[] {
  const placements = placementsFor(path).filter((placement) => text.includes(placement.sentence));
  if (placements.length === 0) return [{ type: "text", value: text }];

  const replacements = placements
    .map((placement) => ({
      placement,
      index: locateAnchor(text, placement),
    }))
    .sort((a, b) => a.index - b.index);

  const parts: AffiliateTextPart[] = [];
  let cursor = 0;
  for (const { placement, index } of replacements) {
    if (index < cursor) {
      throw new Error(`Affiliate placement ${placement.id} overlaps another link on ${placement.path}`);
    }
    if (index > cursor) {
      parts.push({ type: "text", value: text.slice(cursor, index) });
    }
    parts.push({
      type: "link",
      value: placement.anchor,
      href: amazonUsHref(placement.asin),
      id: placement.id,
    });
    cursor = index + placement.anchor.length;
  }
  if (cursor < text.length) {
    parts.push({ type: "text", value: text.slice(cursor) });
  }
  return parts;
}

export function assertPlacementsPresent(path: string, content: string): void {
  for (const placement of placementsFor(path)) {
    locateAnchor(content, placement);
  }
}
