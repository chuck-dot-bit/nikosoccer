# NikoDynamo

Standalone static site for [nikodynamo.com](https://nikodynamo.com). It lives in this folder so it can deploy as its own Cloudflare Pages project, independent of nikosoccer.football.

AleksDynamo, the women's section, is served at `/aleks/` for now and is structured so it can later be pointed at aleksdynamo.com.

## Develop

```bash
cd nikodynamo
npm install
npm run dev
```

## Cloudflare Pages

Create a Pages project with:

- **Root directory:** `nikodynamo`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** 20 or newer

`npm run build` writes a static export to `nikodynamo/dist`. Each route is its own HTML file with a trailing slash.

From the repository root, the same build is:

```bash
cd nikodynamo && npm install && npm run build
```

The recruiting site at the repo root excludes this folder from its TypeScript project, so the existing nikosoccer.football Pages build stays independent.

## Amazon Associates tags

Tracking IDs live in one file: `lib/amazonShopConfig.ts`.

Current values:

- `NIKODYNAMO_CA_TAG` = `nikosoccer20-20` for amazon.ca
- `NIKODYNAMO_US_TAG` = `nikosoccerusa-20` for amazon.com
- `NIKODYNAMO_UK_TAG` for amazon.co.uk
- `NIKODYNAMO_DE_TAG` for amazon.de
- `NIKODYNAMO_FR_TAG` for amazon.fr
- `NIKODYNAMO_ES_TAG` for amazon.es
- `NIKODYNAMO_IT_TAG` for amazon.it

EU tags stay empty, so those marketplaces stay hidden until a tag is filled. Link builders never emit a placeholder or an empty `tag=` value: if a marketplace tag is missing, they fall back to the Canada or United States tag.

Inline article links use the resolved US tag. Do not hardcode prices, and do not hotlink merchant product photos.

## Content

- Shop catalog: `data/shopCatalog.json`
- Goalkeeper tips: `content/tips`
- The Sharp Keeper: `data/briefStories.json` at `/brief`
- Laughs: `data/laughsStories.json` at `/laughs`
- `/news` redirects to `/brief`

Shop pages keep the existing language set: English at `/shop/`, plus `/fr/shop/`, `/de/shop/`, `/es/shop/`, `/it/shop/`, `/nl/shop/`, `/pl/shop/`, and `/sv/shop/`.

## Legal

Operator: Steve Samchuck, Canada. Footer includes the verbatim line: `As an Amazon Associate I earn from qualifying purchases.`

No analytics or ad scripts.
