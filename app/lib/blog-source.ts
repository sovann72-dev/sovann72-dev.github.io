import { DEFAULT_LOCALE, isLocale } from "./i18n";
import { parseFrontmatter } from "./markdown";

const BLOG_DIRECTORY = "content/blogs/";

export function parseBlogSource(filePath: string, raw: string) {
  const normalized = filePath.replace(/\\/g, "/");
  const directoryIndex = normalized.lastIndexOf(BLOG_DIRECTORY);
  const relative =
    directoryIndex >= 0
      ? normalized.slice(directoryIndex + BLOG_DIRECTORY.length)
      : normalized;
  const segments = relative.split("/").filter(Boolean);
  const firstSegment = segments[0]?.toLowerCase();
  const locale =
    segments.length > 1 && isLocale(firstSegment) ? firstSegment : DEFAULT_LOCALE;
  const defaultSlug = segments.at(-1)?.replace(/\.md$/i, "") ?? "";
  const { data, body } = parseFrontmatter(raw);

  return { locale, slug: data.slug || defaultSlug, defaultSlug, data, body };
}
