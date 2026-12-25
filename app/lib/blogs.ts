import { parseBlogSource } from "./blog-source";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
} from "./i18n";
import {
  estimateReadingTime,
  parseMarkdownBlocks,
  type MarkdownBlock,
} from "./markdown";

export type BlogStatus = "published" | "coming-soon";

export interface BlogPostSummary {
  slug: string;
  title: string;
  summary: string;
  status: BlogStatus;
  date: string | null;
  formattedDate: string | null;
  readingTime: string | null;
  order: number;
  contentLocale: Locale;
  isFallback: boolean;
  availableLocales: Locale[];
}

export interface BlogPost extends BlogPostSummary {
  blocks: MarkdownBlock[];
}

interface ParsedBlogVariant {
  locale: Locale;
  slug: string;
  title: string;
  summary: string;
  status?: BlogStatus;
  date?: string;
  order?: number;
  body: string;
  blocks: MarkdownBlock[];
}

interface BlogEntryGroup {
  slug: string;
  variants: Partial<Record<Locale, ParsedBlogVariant>>;
  availableLocales: Locale[];
}

const DATE_FORMATTERS: Record<Locale, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(LOCALE_META.en.intlLocale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  km: new Intl.DateTimeFormat(LOCALE_META.km.intlLocale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  fr: new Intl.DateTimeFormat(LOCALE_META.fr.intlLocale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
};

function formatBlogDate(
  dateStr: string | undefined,
  locale: Locale
): string | null {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return null;
  return DATE_FORMATTERS[locale].format(parsed);
}

const rawMarkdownFiles = import.meta.glob<string>(
  "../../content/blogs/**/*.md",
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
);

function loadBlogGroups(): BlogEntryGroup[] {
  const groupMap = new Map<string, Partial<Record<Locale, ParsedBlogVariant>>>();

  for (const [filePath, raw] of Object.entries(rawMarkdownFiles)) {
    const { locale, slug, defaultSlug, data, body } = parseBlogSource(
      filePath,
      raw
    );
    const status: BlogStatus | undefined =
      data.status === "coming-soon"
        ? "coming-soon"
        : data.status === "published"
          ? "published"
          : undefined;
    const parsedOrder = Number.parseInt(data.order ?? "", 10);
    const order = Number.isFinite(parsedOrder) ? parsedOrder : undefined;

    const variant: ParsedBlogVariant = {
      locale,
      slug,
      title: data.title || defaultSlug,
      summary: data.summary || "",
      status,
      date: data.date || undefined,
      order,
      body,
      blocks: status === "coming-soon" ? [] : parseMarkdownBlocks(body),
    };

    const existing = groupMap.get(slug) ?? {};
    existing[locale] = variant;
    groupMap.set(slug, existing);
  }

  return Array.from(groupMap.entries()).map(([slug, variants]) => ({
    slug,
    variants,
    availableLocales: SUPPORTED_LOCALES.filter((loc) => Boolean(variants[loc])),
  }));
}

const ALL_BLOG_GROUPS = loadBlogGroups();

function resolveGroupForLocale(
  group: BlogEntryGroup,
  requestedLocale: Locale
): BlogPost | undefined {
  const baseVariant =
    group.variants[DEFAULT_LOCALE] ??
    group.variants[group.availableLocales[0]];
  const selectedVariant = group.variants[requestedLocale] ?? baseVariant;

  if (!selectedVariant) return undefined;

  const contentLocale = selectedVariant.locale;
  const status: BlogStatus =
    selectedVariant.status ?? baseVariant?.status ?? "published";
  const date =
    status === "published"
      ? (selectedVariant.date ?? baseVariant?.date ?? null)
      : null;
  const order = selectedVariant.order ?? baseVariant?.order ?? 999;

  return {
    slug: group.slug,
    title: selectedVariant.title,
    summary: selectedVariant.summary,
    status,
    date,
    formattedDate: formatBlogDate(date ?? undefined, requestedLocale),
    readingTime:
      status === "published"
        ? estimateReadingTime(selectedVariant.body, contentLocale, requestedLocale)
        : null,
    order,
    contentLocale,
    isFallback: contentLocale !== requestedLocale,
    availableLocales: group.availableLocales,
    blocks: status === "published" ? selectedVariant.blocks : [],
  };
}

function sortPosts(posts: BlogPost[]): BlogPost[] {
  return posts.sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === "published" ? -1 : 1;
    }
    if (a.date && b.date && a.date !== b.date) {
      return b.date.localeCompare(a.date);
    }
    if (a.order !== b.order) {
      return a.order - b.order;
    }
    return a.title.localeCompare(b.title);
  });
}

export function getAllBlogPosts(locale: Locale = DEFAULT_LOCALE): BlogPostSummary[] {
  const resolved = ALL_BLOG_GROUPS.map((group) =>
    resolveGroupForLocale(group, locale)
  ).filter(
    (post): post is BlogPost =>
      post !== undefined && post.status === "published"
  );

  return sortPosts(resolved).map(({ blocks: _blocks, ...summary }) => summary);
}

export function getBlogPostBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE
): BlogPost | undefined {
  const group = ALL_BLOG_GROUPS.find((item) => item.slug === slug);
  if (!group) return undefined;
  const post = resolveGroupForLocale(group, locale);
  if (!post || post.status !== "published") return undefined;
  return post;
}
