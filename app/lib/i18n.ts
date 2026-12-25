import { useLocation } from "react-router";

export const SUPPORTED_LOCALES = ["en", "km", "fr"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const NON_DEFAULT_LOCALES = ["km", "fr"] as const;

export interface LocaleMeta {
  code: Locale;
  codeLabel: string;
  nativeName: string;
  intlLocale: string;
  hreflang: string;
  ogLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    codeLabel: "EN",
    nativeName: "English",
    intlLocale: "en-US",
    hreflang: "en",
    ogLocale: "en_US",
  },
  km: {
    code: "km",
    codeLabel: "KM",
    nativeName: "ភាសាខ្មែរ",
    intlLocale: "km-KH",
    hreflang: "km",
    ogLocale: "km_KH",
  },
  fr: {
    code: "fr",
    codeLabel: "FR",
    nativeName: "Français",
    intlLocale: "fr-FR",
    hreflang: "fr",
    ogLocale: "fr_FR",
  },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "km" || value === "fr";
}

export function getLocaleFromPathname(pathname: string): Locale {
  const firstSegment = pathname.replace(/^\/+/, "").split("/")[0]?.toLowerCase();
  if (firstSegment === "km" || firstSegment === "fr") {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

export function getAppPathname(url: URL): string {
  return url.pathname.slice(import.meta.env.BASE_URL.length - 1) || "/";
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalized.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0].toLowerCase())) {
    segments.shift();
  }
  return segments.length ? `/${segments.join("/")}` : "/";
}

export function localizePath(path: string, locale: Locale): string {
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;

  const searchIndex = withoutHash.indexOf("?");
  const search = searchIndex >= 0 ? withoutHash.slice(searchIndex) : "";
  const rawPathname =
    searchIndex >= 0 ? withoutHash.slice(0, searchIndex) : withoutHash;

  const basePathname = stripLocalePrefix(rawPathname || "/");

  if (locale === DEFAULT_LOCALE) {
    return `${basePathname}${search}${hash}`;
  }

  const prefixed =
    basePathname === "/" ? `/${locale}` : `/${locale}${basePathname}`;
  return `${prefixed}${search}${hash}`;
}

export function switchLocalePath(
  pathname: string,
  targetLocale: Locale,
  search = "",
  hash = ""
): string {
  return localizePath(`${pathname}${search}${hash}`, targetLocale);
}

export function getPageOrigin(request: Request): string | undefined {
  const siteUrl = import.meta.env.VITE_SITE_URL?.trim();
  if (siteUrl) {
    const url = new URL(siteUrl);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.href !== `${url.origin}/`
    ) {
      throw new Error("VITE_SITE_URL must be an HTTP or HTTPS origin");
    }
    return url.origin;
  }

  // React Router uses localhost as the origin of its build-time requests.
  if (request.headers.has("X-React-Router-Prerender")) return undefined;
  return new URL(request.url).origin;
}

export function getPageMetaLinks(
  path: string,
  origin: string | undefined,
  canonicalLocale: Locale,
  locales: readonly Locale[] = SUPPORTED_LOCALES
) {
  if (!origin) return [];

  const toHref = (loc: Locale) => {
    const localized = localizePath(path, loc).slice(1);
    return `${origin}${import.meta.env.BASE_URL}${localized ? `${localized}/` : ""}`;
  };

  const alternates = locales.map((loc) => ({
    tagName: "link" as const,
    rel: "alternate",
    hrefLang: LOCALE_META[loc].hreflang,
    href: toHref(loc),
  }));

  const defaultLoc = locales.includes(DEFAULT_LOCALE)
    ? DEFAULT_LOCALE
    : locales[0] ?? DEFAULT_LOCALE;

  return [
    {
      tagName: "link" as const,
      rel: "canonical",
      href: toHref(canonicalLocale),
    },
    ...alternates,
    {
      tagName: "link" as const,
      rel: "alternate",
      hrefLang: "x-default",
      href: toHref(defaultLoc),
    },
  ];
}

export function useLocale(): Locale {
  const { pathname } = useLocation();
  return getLocaleFromPathname(pathname);
}
