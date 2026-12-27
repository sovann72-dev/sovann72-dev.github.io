import { ArrowRight } from "@carbon/icons-react";
import { type CSSProperties, Fragment, useEffect, useRef } from "react";
import { Link } from "react-router";
import { getPortfolioContent } from "../data/portfolio";
import type { BlogPostSummary } from "../lib/blogs";
import { LOCALE_META, localizePath, useLocale } from "../lib/i18n";

const ROW_LAYOUT_CLASS =
  "grid gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-x-8";

export function BlogIndexList({
  posts,
  headingLevel = "h3",
  showDescription = true,
  entrance = "list",
  className = "",
}: {
  posts: BlogPostSummary[];
  headingLevel?: "h2" | "h3";
  showDescription?: boolean;
  entrance?: "list" | "story";
  className?: string;
}) {
  const locale = useLocale();
  const blogsCopy = getPortfolioContent(locale).blogs;
  const listRef = useRef<HTMLOListElement>(null);
  const Heading = headingLevel;

  useEffect(() => {
    const list = listRef.current;
    if (!list || entrance !== "list") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    list.dataset.stagger = "armed";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          list.dataset.stagger = "entered";
          observer.disconnect();
          break;
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );

    observer.observe(list);
    return () => {
      observer.disconnect();
      delete list.dataset.stagger;
    };
  }, [entrance, posts.length]);

  if (!posts.length) {
    return <p className="mt-6 text-base text-muted">{blogsCopy.emptyState}</p>;
  }

  return (
    <ol
      ref={listRef}
      className={`blog-list divide-y divide-line border-y border-line ${className}`}
    >
      {posts.map((post, index) => {
        const isPublished = post.status === "published";
        const supportedNames = post.availableLocales
          .map((loc) => LOCALE_META[loc].nativeName)
          .join(", ");

        const renderContent = (isReveal: boolean) => {
          const TitleTag = isReveal ? "div" : Heading;

          return (
            <>
              <div
                className="min-w-0"
                lang={post.isFallback ? post.contentLocale : undefined}
              >
                <TitleTag
                  className={`text-xl leading-snug font-semibold tracking-[-0.025em] ${
                    isPublished
                      ? "blog-row-title text-fg"
                      : isReveal
                        ? "text-fg/85"
                        : "text-fg/75"
                  }`}
                >
                  {post.title}
                </TitleTag>
                {showDescription && post.summary && (
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted">
                    {post.summary}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-muted md:justify-end">
                <span
                  className="blog-lang-mark tabular"
                  aria-label={
                    isReveal
                      ? undefined
                      : `${blogsCopy.availableInPrefix}: ${supportedNames}`
                  }
                >
                  {post.availableLocales.map((loc, locIndex) => (
                    <Fragment key={loc}>
                      {locIndex > 0 && (
                        <span className="blog-lang-sep" aria-hidden="true">
                          /
                        </span>
                      )}
                      <span
                        lang="en"
                        className={
                          loc === post.contentLocale
                            ? "blog-lang-code blog-lang-code--active"
                            : "blog-lang-code"
                        }
                      >
                        {LOCALE_META[loc].codeLabel}
                      </span>
                    </Fragment>
                  ))}
                </span>

                {isPublished ? (
                  <span className="inline-flex items-center gap-2">
                    {post.date && post.formattedDate && (
                      <time
                        dateTime={post.date}
                        className="tabular whitespace-nowrap"
                      >
                        {post.formattedDate}
                      </time>
                    )}
                    {post.readingTime && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular whitespace-nowrap">
                          {post.readingTime}
                        </span>
                      </>
                    )}
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="blog-row-arrow ml-1 shrink-0 text-accent"
                    />
                  </span>
                ) : (
                  <span className="label whitespace-nowrap text-muted">
                    {blogsCopy.comingSoon}
                  </span>
                )}
              </div>
            </>
          );
        };

        return (
          <li
            key={post.slug}
            className="blog-list-item"
            data-story-enter={entrance === "story" ? "stagger" : undefined}
            style={{ "--enter-order": index } as CSSProperties}
          >
            {isPublished ? (
              <Link
                to={localizePath(`/blogs/${post.slug}`, locale)}
                className={`blog-row ${ROW_LAYOUT_CLASS}`}
              >
                {renderContent(false)}
              </Link>
            ) : (
              <div className={ROW_LAYOUT_CLASS}>{renderContent(false)}</div>
            )}

            <div className="blog-wipe" aria-hidden="true" inert>
              <div className="blog-reveal">
                <div className={`blog-reveal-content ${ROW_LAYOUT_CLASS}`}>
                  {renderContent(true)}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
