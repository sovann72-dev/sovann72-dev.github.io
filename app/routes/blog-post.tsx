import { ArrowLeft } from "@carbon/icons-react";
import { useRef } from "react";
import { data, Link } from "react-router";
import type { Route } from "./+types/blog-post";
import { HeadingGradientText } from "../components/GradientText";
import { HeroGridBackdrop } from "../components/HeroGridBackdrop";
import { MarkdownContent } from "../components/MarkdownContent";
import { SiteFooter } from "../components/SiteFooter";
import { StoryNav } from "../components/StoryNav";
import { getPortfolioContent } from "../data/portfolio";
import { getBlogPostBySlug } from "../lib/blogs";
import {
  getAppPathname,
  getLocaleFromPathname,
  getPageMetaLinks,
  getPageOrigin,
  LOCALE_META,
  localizePath,
} from "../lib/i18n";
import { useScrollProgress } from "../lib/useScrollProgress";

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale =
    loaderData?.locale ?? getLocaleFromPathname(location?.pathname ?? "/");
  const { siteMeta, blogs } = getPortfolioContent(locale);

  if (!loaderData) {
    return [{ title: `${blogs.notFoundTitle} — ${siteMeta.name}` }];
  }

  return [
    { title: `${loaderData.post.title} — ${siteMeta.name}` },
    { name: "description", content: loaderData.post.summary },
    { property: "og:locale", content: LOCALE_META[locale].ogLocale },
    ...getPageMetaLinks(
      `/blogs/${encodeURIComponent(loaderData.post.slug)}`,
      loaderData.origin,
      loaderData.post.contentLocale,
      loaderData.post.availableLocales
    ),
  ];
}

export function loader({ params, request, url }: Route.LoaderArgs) {
  const locale = getLocaleFromPathname(getAppPathname(url));
  const post = getBlogPostBySlug(params.slug, locale);

  if (!post) {
    throw data("Blog post not found", { status: 404 });
  }

  return {
    locale,
    origin: getPageOrigin(request),
    post,
  };
}

export default function BlogPostPage({ loaderData }: Route.ComponentProps) {
  const { locale, post } = loaderData;
  const heroRef = useRef<HTMLElement>(null);
  const { blogs: blogsCopy, hero: heroCopy } = getPortfolioContent(locale);
  const isPublished = post.status === "published";
  const blogsIndexPath = localizePath("/blogs", locale);
  const contentLang = post.isFallback ? post.contentLocale : undefined;

  useScrollProgress();

  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg text-fg">
      {isPublished && <div className="scroll-progress-bar" aria-hidden="true" />}
      <StoryNav />

      <main className="flex-1">
        <article>
          <header
            ref={heroRef}
            className="blog-post-hero relative isolate overflow-x-clip border-b border-line"
          >
            <HeroGridBackdrop
              sectionRef={heroRef}
              pauseLabel={heroCopy.pauseMotion}
              playLabel={heroCopy.playMotion}
              showSkills={false}
            />

            <div className="blog-post-hero-shell relative z-10 w-full">
              <Link
                to={blogsIndexPath}
                className="u-link label inline-flex min-h-10 items-center gap-2 text-muted hover:text-fg"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{blogsCopy.allBlogs}</span>
              </Link>

              <div className="mt-8 max-w-[44rem]">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
                  {isPublished ? (
                    <>
                      {post.date && post.formattedDate && (
                        <time dateTime={post.date} className="tabular label">
                          {post.formattedDate}
                        </time>
                      )}
                      {post.readingTime && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular label">
                            {post.readingTime}
                          </span>
                        </>
                      )}
                    </>
                  ) : (
                    <span className="label text-accent">
                      {blogsCopy.comingSoon}
                    </span>
                  )}
                </div>

                <h1
                  id="story-start"
                  tabIndex={-1}
                  lang={contentLang}
                  className="blog-post-title mt-4 scroll-mt-20 text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-fg sm:text-5xl"
                >
                  <HeadingGradientText>{post.title}</HeadingGradientText>
                </h1>

                {post.summary && (
                  <p
                    lang={contentLang}
                    className="mt-5 text-base leading-relaxed text-muted sm:text-lg"
                  >
                    {post.summary}
                  </p>
                )}

                {post.availableLocales.length > 0 && (
                  <div className="blog-post-langs mt-7 flex flex-wrap items-center gap-3">
                    <span className="label text-muted">
                      {blogsCopy.availableInPrefix}
                    </span>
                    <ul
                      aria-label={blogsCopy.languagesLabel}
                      className="blog-post-lang-group inline-flex flex-wrap items-center"
                    >
                      {post.availableLocales.map((loc) => {
                        const meta = LOCALE_META[loc];
                        const isActive = loc === post.contentLocale;

                        return (
                          <li key={loc}>
                            <Link
                              to={localizePath(`/blogs/${post.slug}`, loc)}
                              lang={loc}
                              hrefLang={meta.hreflang}
                              aria-current={isActive ? "page" : undefined}
                              className={`blog-post-lang-link${
                                isActive ? " blog-post-lang-link--active" : ""
                              }`}
                            >
                              <span
                                lang="en"
                                className="blog-post-lang-code tabular"
                              >
                                {meta.codeLabel}
                              </span>
                              <span>{meta.nativeName}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </header>

          <div className="blog-post-body-shell">
            <div className="max-w-[44rem]">
              {post.isFallback && (
                <p role="note" className="blog-fallback-note mb-8 text-sm">
                  {blogsCopy.fallbackNotice(
                    LOCALE_META[post.contentLocale].nativeName
                  )}
                </p>
              )}

              {isPublished ? (
                <MarkdownContent
                  blocks={post.blocks}
                  lang={contentLang}
                  className="blog-prose"
                />
              ) : (
                <p className="text-base leading-relaxed text-muted">
                  {blogsCopy.inProgressBody}
                </p>
              )}

              <footer className="mt-14 border-t border-line pt-8">
                <Link
                  to={blogsIndexPath}
                  className="u-link label inline-flex min-h-10 items-center gap-2 text-muted hover:text-fg"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>{blogsCopy.backToAllBlogs}</span>
                </Link>
              </footer>
            </div>
          </div>
        </article>
      </main>

      <SiteFooter topHref="#top" />
    </div>
  );
}
