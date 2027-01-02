import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_DYNAMIC_RULES = 90;
const MAX_STATIC_RULES = 2000;
const redirectsPath = resolve("public/_redirects");

function isDynamicSource(source) {
  return source.includes("*") || /:[A-Za-z]\w*/.test(source);
}

const lines = readFileSync(redirectsPath, "utf8").split(/\r?\n/);
let staticRules = 0;
let dynamicRules = 0;
let seenDynamic = false;
const lateStatic = [];

for (const [index, line] of lines.entries()) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;

  const source = trimmed.split(/\s+/)[0];
  const dynamic = isDynamicSource(source);

  // Cloudflare Pages counts the first splat/placeholder and every later rule as dynamic.
  if (dynamic || seenDynamic) {
    seenDynamic = true;
    dynamicRules += 1;
    if (!dynamic) lateStatic.push(`${index + 1}: ${trimmed}`);
  } else {
    staticRules += 1;
  }
}

if (lateStatic.length > 0) {
  console.error(
    `public/_redirects has ${lateStatic.length} exact rule(s) after a dynamic rule. Cloudflare would count those as dynamic:`,
  );
  for (const rule of lateStatic.slice(0, 10)) console.error(`  ${rule}`);
  process.exit(1);
}

if (staticRules > MAX_STATIC_RULES) {
  console.error(
    `public/_redirects has ${staticRules} static rules; Cloudflare Pages allows ${MAX_STATIC_RULES}.`,
  );
  process.exit(1);
}

if (dynamicRules > MAX_DYNAMIC_RULES) {
  console.error(
    `public/_redirects has ${dynamicRules} dynamic rules; keep this at or under ${MAX_DYNAMIC_RULES} so Cloudflare Pages does not drop later redirects.`,
  );
  process.exit(1);
}

console.log(
  `Redirect check passed: ${staticRules} static rules, ${dynamicRules} dynamic rules (limit ${MAX_DYNAMIC_RULES}).`,
);
