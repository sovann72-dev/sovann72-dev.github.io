import { Fragment } from "react";
import { Link } from "react-router";
import { localizePath, type Locale, useLocale } from "../lib/i18n";
import type { InlineNode, MarkdownBlock } from "../lib/markdown";

function resolveMediaSrc(src: string): string {
  if (src.startsWith("/")) {
    return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;
  }
  return src;
}

function renderInline(nodes: InlineNode[], locale: Locale) {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return <Fragment key={index}>{node.value}</Fragment>;
      case "strong":
        return <strong key={index}>{node.value}</strong>;
      case "em":
        return <em key={index}>{node.value}</em>;
      case "del":
        return <del key={index}>{node.value}</del>;
      case "code":
        return (
          <code key={index} lang="en">
            {node.value}
          </code>
        );
      case "link":
        if (node.href.startsWith("/")) {
          return (
            <Link key={index} to={localizePath(node.href, locale)}>
              {node.label}
            </Link>
          );
        }
        if (node.href.startsWith("#")) {
          return (
            <a key={index} href={node.href}>
              {node.label}
            </a>
          );
        }
        return (
          <a key={index} href={node.href} target="_blank" rel="noreferrer">
            {node.label}
          </a>
        );
    }
  });
}

export function MarkdownContent({
  blocks,
  className = "",
  lang,
}: {
  blocks: MarkdownBlock[];
  className?: string;
  lang?: Locale;
}) {
  const locale = useLocale();

  return (
    <div className={className} lang={lang}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const Tag = `h${block.level}` as const;
            return <Tag key={index}>{block.text}</Tag>;
          }
          case "paragraph":
            return <p key={index}>{renderInline(block.content, locale)}</p>;
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, locale)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, locale)}</li>
                ))}
              </ol>
            );
          case "blockquote":
            return (
              <blockquote key={index}>
                {block.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex}>{renderInline(paragraph, locale)}</p>
                ))}
              </blockquote>
            );
          case "code":
            return (
              <figure key={index} className="blog-code-block" lang="en">
                {block.lang && (
                  <figcaption className="label text-muted">
                    {block.lang}
                  </figcaption>
                )}
                <pre>
                  <code>{block.value}</code>
                </pre>
              </figure>
            );
          case "media":
            return (
              <figure key={index} className="blog-media">
                <div className="blog-media-frame">
                  <img
                    src={resolveMediaSrc(block.src)}
                    alt={block.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
          case "hr":
            return <hr key={index} />;
        }
      })}
    </div>
  );
}
