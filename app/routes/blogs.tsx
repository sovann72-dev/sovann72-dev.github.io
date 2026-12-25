import { ArrowLeft } from "@carbon/icons-react";
import { Link } from "react-router";
import type { Route } from "./+types/blogs";
import { BlogIndexList } from "../components/BlogIndexList";
import { HeadingGradientText } from "../components/GradientText";
import { SiteFooter } from "../components/SiteFooter";
import { StoryNav } from "../components/StoryNav";
import { getPortfolioContent } from "../data/portfolio";
import { getAllBlogPosts } from "../lib/blogs";
import {
  DEFAULT_LOCALE,
  getAppPathname,
  getLocaleFromPathname,
  getPageMetaLinks,
  getPageOrigin,
  LOCALE_META,
  localizePath,
} from "../lib/i18n";

export function meta({ loaderData }: Route.MetaArgs) {
  const locale = loaderData?.locale ?? DEFAULT_LOCALE;
  const { siteMeta, blogs } = getPortfolioContent(locale);

  return [
    { title: `${blogs.pageTitleSuffix} — ${siteMeta.name}` },
    { name: "description", content: blogs.pageDescription },
    { property: "og:locale", content: LOCALE_META[locale].ogLocale },
    ...getPageMetaLinks("/blogs", loaderData?.origin, locale),
  ];
}

export function loader({ request, url }: Route.LoaderArgs) {
  const locale = getLocaleFromPathname(getAppPathname(url));
  return {
    locale,
    origin: getPageOrigin(request),
    posts: getAllBlogPosts(locale),
  };
}

export default function BlogsPage({ loaderData }: Route.ComponentProps) {
  const { locale, posts } = loaderData;
  const blogsCopy = getPortfolioContent(locale).blogs;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg text-fg">
      <StoryNav />
      <main className="flex-1">
        <div className="chapter-shell">
          <Link
            to={localizePath("/", locale)}
            className="u-link label inline-flex min-h-10 items-center gap-2 text-muted hover:text-fg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{blogsCopy.backHome}</span>
          </Link>

          <h1
            id="story-start"
            tabIndex={-1}
            className="chapter-title mt-6 scroll-mt-20 text-fg"
          >
            <HeadingGradientText>{blogsCopy.title}</HeadingGradientText>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {blogsCopy.pageDescription}
          </p>

          <BlogIndexList
            posts={posts}
            headingLevel="h2"
            showDescription
            className="mt-12 lg:mt-16"
          />
        </div>
      </main>
      <SiteFooter topHref="#top" />
    </div>
  );
}
