import { ArrowRight } from "@carbon/icons-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import { getPortfolioContent } from "../data/portfolio";
import type { BlogPostSummary } from "../lib/blogs";
import { localizePath, useLocale } from "../lib/i18n";
import { BlogIndexList } from "./BlogIndexList";

export function BlogsSection({ posts }: { posts: BlogPostSummary[] }) {
  const locale = useLocale();
  const blogsCopy = getPortfolioContent(locale).blogs;

  const actionContent = (
    <>
      <span>{blogsCopy.actionLabel}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </>
  );

  return (
    <section
      id="blogs"
      tabIndex={-1}
      className="scroll-mt-14 border-b border-line"
    >
      <div className="chapter-shell">
        <h2 className="chapter-title" data-story-enter="reveal">
          {blogsCopy.title}
        </h2>

        <BlogIndexList
          posts={posts}
          headingLevel="h3"
          showDescription={false}
          entrance="story"
          className="mt-10 lg:mt-14"
        />

        <div
          className="mt-8"
          data-story-enter="stagger"
          style={{ "--enter-order": posts.length } as CSSProperties}
        >
          <Link to={localizePath("/blogs", locale)} className="wipe-btn">
            <span className="wipe-btn-base">{actionContent}</span>
            <span className="wipe-btn-wipe" aria-hidden="true" inert>
              <span className="wipe-btn-reveal">
                <span className="wipe-btn-reveal-content">{actionContent}</span>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
