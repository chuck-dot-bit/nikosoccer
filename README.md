# nikosoccer

Recruiting profile and goalkeeper site for Niko, Class of 2027, Vancouver, BC.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

`npm run build` writes a static export to `dist/` for Cloudflare Pages. Each route is its own HTML file, so `/bets`, `/laughs`, and `/brief` load directly without a single-page fallback.

Links and images are root-relative, so the site works on any host. A custom domain can point at it later.

## US Amazon.com inline links

Selected `/tips` and `/brief` sentences carry text links to `https://www.amazon.com/dp/<ASIN>?tag=<US_NIKO_TAG>`. The tracking ID lives in `lib/amazonAffiliate.ts` as `US_NIKO_TAG`, currently the unconfirmed placeholder `<US_NIKO_TAG>`. Do not substitute the Canadian tag `nikosoccer20-20`. Replace the placeholder with the verified US Associates tag before publishing. Existing `/shop` Amazon.ca links are unchanged.

## Goalkeeper tips

Add a Markdown file in `content/tips`. The filename becomes the URL. Front matter:

```yaml
title: A clear title
description: One sentence for the index and for search.
date: 2026-12-16
order: 4
```

## The Sharp Keeper

Soccer stories live in `data/briefStories.json` and publish at `/brief`. Bets stories live in `data/betsStories.json` and publish at `/bets`. Laughs stories live in `data/laughsStories.json` and publish at `/laughs`. Add a new object at the end of the matching array. Each page sorts by `date`, newest first. Each story is the full piece on this site. `source_url` and `additional_sources` are optional text-article links. Leave out video pages and any link that does not open in Canada. `/news` redirects to `/brief`.

## Niko Shop

The catalog lives in `data/nikoShopCatalog.json` and publishes at `/shop`. Each card builds an Amazon.ca link from `asin_ca` with the Associates tag `nikosoccer20-20`. Do not hotlink merchant product images.

## Languages

English stays at the root URLs. French, German, Spanish, Italian, Dutch, Polish, and Swedish home, about, and shop pages live under `/fr/`, `/de/`, `/es/`, `/it/`, `/nl/`, `/pl/`, and `/sv/`. Copy lives in `lib/i18n`. The header language switcher stores a manual choice in `localStorage` and does not redirect by IP.

## Contact

Scholarship recruiting inquiries go to nikostef2025@gmail.com. The link is a mailto with a subject line, with Copy email and Open in Gmail beside it. Do not add a phone number, a home address, or a social handle.

The highlight reel plays from `https://media.nikosoccer.football/niko-reel-v21.mp4` and stops on the Accomplishments card.
