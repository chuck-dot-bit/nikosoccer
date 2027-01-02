import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_DYNAMIC_RULES = 90;
const MAX_STATIC_RULES = 2000;
const LANGS = ["fr", "de", "es", "it", "nl", "pl", "sv"];
const SPORTS = [
  "hockey",
  "cfl",
  "nfl",
  "lacrosse",
  "handball",
  "rugby",
  "padel",
  "pickleball",
  "training",
  "fitness",
  "running",
  "soccer",
];

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = process.argv[2] === "nikodynamo" ? "nikodynamo" : "nikosoccer";
const siteRoot = site === "nikodynamo" ? join(root, "nikodynamo") : root;
const redirectsPath = join(siteRoot, "public/_redirects");
const distDir = join(siteRoot, "dist");
const nikodynamoDist = join(root, "nikodynamo/dist");

function isDynamicSource(source) {
  return source.includes("*") || /:[A-Za-z]\w*/.test(source);
}

function parseRedirects(filePath) {
  const rules = [];
  const lines = readFileSync(filePath, "utf8").split(/\r?\n/);
  let staticRules = 0;
  let dynamicRules = 0;
  let seenDynamic = false;
  const lateStatic = [];

  for (const [index, line] of lines.entries()) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [source, destination, code] = trimmed.split(/\s+/);
    if (!source || !destination) {
      throw new Error(`${filePath}:${index + 1} is not a valid redirect`);
    }
    const dynamic = isDynamicSource(source);
    if (dynamic || seenDynamic) {
      seenDynamic = true;
      dynamicRules += 1;
      if (!dynamic) lateStatic.push(`${index + 1}: ${trimmed}`);
    } else {
      staticRules += 1;
    }
    rules.push({ source, destination, code: code ?? "302", line: index + 1 });
  }

  return { rules, staticRules, dynamicRules, lateStatic };
}

function collectBuiltPaths(dir) {
  const paths = new Set(["/"]);
  if (!existsSync(dir)) return paths;

  function walk(current, prefix) {
    for (const entry of readdirSync(current)) {
      const full = join(current, entry);
      const nextPrefix = `${prefix}/${entry}`;
      if (statSync(full).isDirectory()) {
        walk(full, nextPrefix);
        continue;
      }
      if (entry === "index.html") {
        paths.add(prefix === "" ? "/" : `${prefix}/`);
        paths.add(prefix === "" ? "/" : prefix);
      } else {
        paths.add(nextPrefix);
      }
    }
  }

  walk(dir, "");
  return paths;
}

function normalizePath(path) {
  if (!path || path === "/") return "/";
  const withLead = path.startsWith("/") ? path : `/${path}`;
  return withLead.endsWith("/") ? withLead : `${withLead}/`;
}

function pathExists(paths, path) {
  const normalized = normalizePath(path);
  return paths.has(normalized) || paths.has(normalized.slice(0, -1)) || paths.has(path);
}

function destinationPath(destination) {
  if (destination.startsWith("https://nikodynamo.com")) {
    return {
      site: "nikodynamo",
      path: destination.replace("https://nikodynamo.com", "") || "/",
    };
  }
  if (destination.startsWith("http://") || destination.startsWith("https://")) {
    return { site: "external", path: destination };
  }
  return { site, path: destination };
}

function expandPlaceholders(value, captures) {
  return value.replace(/:([A-Za-z]\w*)/g, (_, name) => captures[name] ?? "");
}

function sampleSources(source) {
  if (!isDynamicSource(source)) return [{ source, captures: {} }];

  const samples = [];

  if (source === "/shop/*" || source.endsWith("/shop/*") || source.includes(":")) {
    if (source === "/shop/*") {
      samples.push({ source: "/shop/x", captures: {} });
    }
    if (source === "/:a/shop/*") {
      for (const a of [...LANGS, ...SPORTS, "aleks"]) {
        samples.push({ source: `/${a}/shop/x`, captures: { a } });
      }
    }
    if (source === "/:a/:b/shop/*") {
      for (const lang of LANGS) {
        for (const sport of SPORTS) {
          samples.push({ source: `/${lang}/${sport}/shop/x`, captures: { a: lang, b: sport } });
        }
        samples.push({ source: `/${lang}/aleks/shop/x`, captures: { a: lang, b: "aleks" } });
      }
      for (const sport of SPORTS) {
        samples.push({ source: `/aleks/${sport}/shop/x`, captures: { a: "aleks", b: sport } });
      }
    }
    if (source === "/:a/:b/:c/shop/*") {
      for (const lang of LANGS) {
        for (const sport of SPORTS) {
          samples.push({
            source: `/${lang}/aleks/${sport}/shop/x`,
            captures: { a: lang, b: "aleks", c: sport },
          });
        }
      }
    }
  }

  if (source.endsWith("/*") && !source.includes(":")) {
    samples.push({ source: source.replace("/*", "/x"), captures: {} });
  }

  return samples;
}

function followLocal(path, rules, paths, seen = new Set()) {
  const normalized = normalizePath(path);
  if (pathExists(paths, normalized)) return { ok: true, path: normalized };
  if (seen.has(normalized)) return { ok: false, path: normalized, reason: "redirect loop" };
  seen.add(normalized);

  for (const rule of rules) {
    if (isDynamicSource(rule.source)) continue;
    if (normalizePath(rule.source) !== normalized && rule.source !== path && rule.source !== normalized.slice(0, -1)) {
      continue;
    }
    const dest = destinationPath(rule.destination);
    if (dest.site === "external") return { ok: true, path: dest.path };
    if (dest.site !== site && dest.site !== "nikodynamo") {
      return { ok: false, path: dest.path, reason: "unexpected destination site" };
    }
    if (dest.site === "nikodynamo" && site !== "nikodynamo") {
      return { ok: true, path: dest.path, externalNikodynamo: dest.path };
    }
    return followLocal(dest.path, rules, paths, seen);
  }

  return { ok: false, path: normalized, reason: "missing built path" };
}

if (!existsSync(distDir)) {
  console.error(`${site} dist/ is missing. Run the redirect target check after next build.`);
  process.exit(1);
}
if (!existsSync(nikodynamoDist)) {
  console.error("nikodynamo/dist is missing. Build nikodynamo before checking redirect targets.");
  process.exit(1);
}

const parsed = parseRedirects(redirectsPath);
const failures = [];

if (parsed.lateStatic.length) {
  failures.push(`exact rules appear after a dynamic rule: ${parsed.lateStatic[0]}`);
}
if (parsed.staticRules > MAX_STATIC_RULES) {
  failures.push(`${parsed.staticRules} static rules exceeds ${MAX_STATIC_RULES}`);
}
if (parsed.dynamicRules > MAX_DYNAMIC_RULES) {
  failures.push(`${parsed.dynamicRules} dynamic rules exceeds ${MAX_DYNAMIC_RULES}`);
}

const localPaths = collectBuiltPaths(distDir);
const dynamoPaths = collectBuiltPaths(nikodynamoDist);
const nikodynamoRedirects = parseRedirects(join(root, "nikodynamo/public/_redirects")).rules;

let checked = 0;
for (const rule of parsed.rules) {
  const samples = sampleSources(rule.source);
  if (samples.length === 0) {
    failures.push(`${redirectsPath}:${rule.line} dynamic source ${rule.source} has no audit samples`);
    continue;
  }
  for (const sample of samples) {
    const destination = expandPlaceholders(rule.destination, sample.captures);
    const dest = destinationPath(destination);
    checked += 1;
    if (dest.site === "external") continue;

    if (dest.site === "nikodynamo") {
      const resolved = followLocal(dest.path, nikodynamoRedirects, dynamoPaths);
      if (!resolved.ok) {
        failures.push(
          `${rule.source} -> ${destination} missing in nikodynamo build (${resolved.reason}: ${resolved.path})`,
        );
      }
      continue;
    }

    const resolved = followLocal(dest.path, parsed.rules, localPaths);
    if (!resolved.ok) {
      failures.push(`${rule.source} -> ${destination} missing in ${site} build (${resolved.reason}: ${resolved.path})`);
    }
  }
}

if (failures.length) {
  console.error(`Redirect target check failed for ${site}:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(
  `Redirect target check passed for ${site}: ${parsed.staticRules} static, ${parsed.dynamicRules} dynamic, ${checked} targets resolved.`,
);
