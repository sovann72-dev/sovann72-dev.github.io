import { DEFAULT_LOCALE, type Locale } from "./i18n";

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "strong"; value: string }
  | { type: "em"; value: string }
  | { type: "del"; value: string }
  | { type: "code"; value: string }
  | { type: "link"; label: string; href: string };

export type MarkdownBlock =
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "paragraph"; content: InlineNode[] }
  | { type: "ul"; items: InlineNode[][] }
  | { type: "ol"; items: InlineNode[][] }
  | { type: "blockquote"; paragraphs: InlineNode[][] }
  | { type: "code"; lang?: string; value: string }
  | { type: "media"; alt: string; src: string; caption?: string }
  | { type: "hr" };

export interface ParsedFrontmatter {
  data: Record<string, string>;
  body: string;
}

export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n?/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) {
    return { data: {}, body: normalized.trim() };
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colonIndex = trimmed.indexOf(":");
    if (colonIndex === -1) continue;

    const key = trimmed.slice(0, colonIndex).trim();
    let value = trimmed.slice(colonIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  const body = normalized.slice(match[0].length).trim();
  return { data, body };
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("./") ||
    trimmed.startsWith("../")
  ) {
    return true;
  }
  try {
    const url = new URL(trimmed);
    return (
      url.protocol === "https:" ||
      url.protocol === "http:" ||
      url.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

const INLINE_PATTERN =
  /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|~~([^~]+)~~/g;

export function parseInline(text: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push({ type: "text", value: text.slice(lastIndex, index) });
    }

    if (match[1] !== undefined) {
      nodes.push({ type: "code", value: match[1] });
    } else if (match[2] !== undefined && match[3] !== undefined) {
      if (isSafeHref(match[3])) {
        nodes.push({ type: "link", label: match[2], href: match[3] });
      } else {
        nodes.push({ type: "text", value: match[2] });
      }
    } else if (match[4] !== undefined) {
      nodes.push({ type: "strong", value: match[4] });
    } else if (match[5] !== undefined) {
      nodes.push({ type: "em", value: match[5] });
    } else if (match[6] !== undefined) {
      nodes.push({ type: "del", value: match[6] });
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push({ type: "text", value: text.slice(lastIndex) });
  }

  return nodes;
}

const MEDIA_LINE_PATTERN =
  /^!\[([^\]]*)\]\(([^)\s]*)(?:\s+"([^"]*)")?\)\s*$/;

function isSafeMediaSrc(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("./") ||
    trimmed.startsWith("../")
  ) {
    return true;
  }
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isBlockBoundary(line: string): boolean {
  const trimmed = line.trim();
  return (
    trimmed === "" ||
    /^```/.test(trimmed) ||
    /^#{1,4}\s+/.test(trimmed) ||
    /^(?:---+|\*\*\*+|___+)\s*$/.test(trimmed) ||
    /^>\s?/.test(trimmed) ||
    /^[-*]\s+/.test(trimmed) ||
    /^\d+\.\s+/.test(trimmed) ||
    MEDIA_LINE_PATTERN.test(trimmed)
  );
}

export function parseMarkdownBlocks(body: string): MarkdownBlock[] {
  const lines = body.replace(/\r\n?/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    const fenceMatch = trimmed.match(/^```([^\s`]+)?/);
    if (fenceMatch) {
      const lang = fenceMatch[1];
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: "code", lang, value: codeLines.join("\n") });
      continue;
    }

    // Horizontal rule
    if (/^(?:---+|\*\*\*+|___+)\s*$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Standalone media block (image / gif); skip empty or unsafe sources
    const mediaMatch = trimmed.match(MEDIA_LINE_PATTERN);
    if (mediaMatch) {
      const alt = mediaMatch[1].trim();
      const rawSrc = mediaMatch[2].trim();
      const title = mediaMatch[3]?.trim();
      if (rawSrc && isSafeMediaSrc(rawSrc)) {
        blocks.push({
          type: "media",
          alt,
          src: rawSrc,
          caption: title || alt || undefined,
        });
      }
      i++;
      continue;
    }

    // Heading (# maps to h2 so the page title stays the sole h1)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const rawLevel = headingMatch[1].length;
      const level: 2 | 3 | 4 = rawLevel <= 2 ? 2 : rawLevel === 3 ? 3 : 4;
      blocks.push({ type: "heading", level, text: headingMatch[2].trim() });
      i++;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const paragraphs = quoteLines
        .join("\n")
        .split(/\n{2,}/)
        .map((chunk) => chunk.replace(/\n/g, " ").trim())
        .filter(Boolean)
        .map(parseInline);
      if (paragraphs.length) {
        blocks.push({ type: "blockquote", paragraphs });
      }
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: InlineNode[][] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        const parts = [lines[i].trim().replace(/^[-*]\s+/, "")];
        i++;
        while (
          i < lines.length &&
          /^\s+\S/.test(lines[i]) &&
          !isBlockBoundary(lines[i])
        ) {
          parts.push(lines[i].trim());
          i++;
        }
        items.push(parseInline(parts.join(" ")));
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: InlineNode[][] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const parts = [lines[i].trim().replace(/^\d+\.\s+/, "")];
        i++;
        while (
          i < lines.length &&
          /^\s+\S/.test(lines[i]) &&
          !isBlockBoundary(lines[i])
        ) {
          parts.push(lines[i].trim());
          i++;
        }
        items.push(parseInline(parts.join(" ")));
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [trimmed];
    i++;
    while (i < lines.length && !isBlockBoundary(lines[i])) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "paragraph", content: parseInline(paraLines.join(" ")) });
  }

  return blocks;
}

function countWords(plainText: string, locale: Locale): number {
  if (!plainText) return 0;

  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: "word" });
    let count = 0;
    for (const part of segmenter.segment(plainText)) {
      if (part.isWordLike) count++;
    }
    return count;
  }

  return plainText.split(/\s+/).length;
}

export function formatReadingTime(minutes: number, locale: Locale): string {
  switch (locale) {
    case "km":
      return `អាន ${minutes} នាទី`;
    case "fr":
      return `${minutes} min de lecture`;
    case "en":
    default:
      return `${minutes} min read`;
  }
}

export function estimateReadingTime(
  body: string,
  contentLocale: Locale = DEFAULT_LOCALE,
  uiLocale: Locale = contentLocale
): string {
  const plainText = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^!\[[^\]]*\]\([^)]*\)\s*$/gm, " ")
    .replace(/[`*_~#>\-\[\]()]/g, " ")
    .trim();
  const words = countWords(plainText, contentLocale);
  const wordsPerMinute = contentLocale === "km" ? 210 : 220;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return formatReadingTime(minutes, uiLocale);
}
