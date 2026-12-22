export const locales = ["en", "fr", "de", "es", "it", "nl", "pl", "sv"] as const;

export type Locale = (typeof locales)[number];

export const prefixedLocales = ["fr", "de", "es", "it", "nl", "pl", "sv"] as const;

export type PrefixedLocale = (typeof prefixedLocales)[number];

export const defaultLocale: Locale = "en";

export const localeStorageKey = "niko-lang";

export const languageNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  nl: "Nederlands",
  pl: "Polski",
  sv: "Svenska",
};

export const languageCodes: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  de: "DE",
  es: "ES",
  it: "IT",
  nl: "NL",
  pl: "PL",
  sv: "SV",
};

export const htmlLang: Record<Locale, string> = {
  en: "en-CA",
  fr: "fr",
  de: "de",
  es: "es",
  it: "it",
  nl: "nl",
  pl: "pl",
  sv: "sv",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_CA",
  fr: "fr_CA",
  de: "de_DE",
  es: "es_ES",
  it: "it_IT",
  nl: "nl_NL",
  pl: "pl_PL",
  sv: "sv_SE",
};

export const localizedCorePaths = ["/", "/about", "/shop"] as const;

export type LocalizedCorePath = (typeof localizedCorePaths)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isPrefixedLocale(value: string): value is PrefixedLocale {
  return (prefixedLocales as readonly string[]).includes(value);
}

export function isLocalizedCorePath(path: string): path is LocalizedCorePath {
  const normalized = path === "" ? "/" : path.replace(/\/$/, "") || "/";
  return (localizedCorePaths as readonly string[]).includes(normalized);
}

export function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withLead = path.startsWith("/") ? path : `/${path}`;
  return withLead.endsWith("/") ? withLead.slice(0, -1) : withLead;
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment && isPrefixedLocale(segment) ? segment : "en";
}

export function stripLocalePrefix(pathname: string): string {
  const locale = localeFromPathname(pathname);
  if (locale === "en") return normalizePath(pathname);
  const stripped = pathname.replace(new RegExp(`^/${locale}`), "") || "/";
  return normalizePath(stripped);
}

export function localizedHref(locale: Locale, path: string): string {
  const normalized = normalizePath(path);
  if (locale === "en") return normalized === "/" ? "/" : `${normalized}/`;
  if (!isLocalizedCorePath(normalized)) return normalized === "/" ? "/" : `${normalized}/`;
  if (normalized === "/") return `/${locale}/`;
  return `/${locale}${normalized}/`;
}

export function switchLocaleHref(pathname: string, target: Locale): string {
  const currentPath = stripLocalePrefix(pathname);
  if (isLocalizedCorePath(currentPath)) {
    return localizedHref(target, currentPath);
  }
  return target === "en" ? "/" : `/${target}/`;
}

export function absoluteUrl(path: string): string {
  const normalized = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return `https://nikosoccer.football${normalized === "/" ? "/" : normalized}`;
}

export function hreflangLanguages(path: LocalizedCorePath): Record<string, string> {
  const en = absoluteUrl(path === "/" ? "/" : `${path}/`);
  const fr = absoluteUrl(path === "/" ? "/fr/" : `/fr${path}/`);
  const de = absoluteUrl(path === "/" ? "/de/" : `/de${path}/`);
  const es = absoluteUrl(path === "/" ? "/es/" : `/es${path}/`);
  const it = absoluteUrl(path === "/" ? "/it/" : `/it${path}/`);
  const nl = absoluteUrl(path === "/" ? "/nl/" : `/nl${path}/`);
  const pl = absoluteUrl(path === "/" ? "/pl/" : `/pl${path}/`);
  const sv = absoluteUrl(path === "/" ? "/sv/" : `/sv${path}/`);

  return {
    "en-CA": en,
    "en-US": en,
    "en-GB": en,
    en,
    "x-default": en,
    "fr-CA": fr,
    "fr-FR": fr,
    fr,
    "de-DE": de,
    de,
    "es-ES": es,
    es,
    "it-IT": it,
    it,
    "nl-NL": nl,
    nl,
    "pl-PL": pl,
    pl,
    "sv-SE": sv,
    sv,
  };
}

export function canonicalFor(locale: Locale, path: LocalizedCorePath): string {
  return localizedHref(locale, path);
}
