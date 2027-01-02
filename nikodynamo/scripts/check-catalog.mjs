import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogs = ["data/shopCatalog.json", "data/sportCatalog.json"];
const failures = [];

for (const relative of catalogs) {
  const items = JSON.parse(readFileSync(join(root, relative), "utf8"));
  if (!Array.isArray(items)) {
    failures.push(`${relative} is not an array`);
    continue;
  }
  for (const item of items) {
    const id = item?.id ?? "(missing id)";
    const text = typeof item?.why_we_recommend === "string" ? item.why_we_recommend.trim() : "";
    if (!text) {
      failures.push(`${relative} ${id} is missing a non-empty why_we_recommend`);
    }
  }
}

if (failures.length) {
  console.error("Catalog check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Catalog check passed: every item has a non-empty why_we_recommend.");
