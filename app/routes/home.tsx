import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import type { Route } from "./+types/home";
import { BlogsSection } from "../components/BlogsSection";
import { ContactSection } from "../components/ContactSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { HeroBrief } from "../components/HeroBrief";
import { SiteFooter } from "../components/SiteFooter";
import { StoryNav } from "../components/StoryNav";
import { WorkLedger } from "../components/WorkLedger";
import { getPortfolioContent } from "../data/portfolio";
import { getAllBlogPosts } from "../lib/blogs";
import {
  DEFAULT_LOCALE,
  getAppPathname,
  getLocaleFromPathname,
  getPageMetaLinks,
  getPageOrigin,
  LOCALE_META,
} from "../lib/i18n";
import { useScrollProgress } from "../lib/useScrollProgress";

export function meta({ loaderData }: Route.MetaArgs) {
  const locale = loaderData?.locale ?? DEFAULT_LOCALE;
  const { siteMeta } = getPortfolioContent(locale);

  return [
    { title: siteMeta.title },
    { name: "description", content: siteMeta.description },
    { property: "og:locale", content: LOCALE_META[locale].ogLocale },
    ...getPageMetaLinks("/", loaderData?.origin, locale),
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

export default function Home({ loaderData }: Route.ComponentProps) {
  const storyRef = useRef<HTMLElement>(null);
  const { hash } = useLocation();

  useScrollProgress();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "auto" });
    }
  }, [hash]);

  useEffect(() => {
    const story = storyRef.current;
    if (!story || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-entered", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    story
      .querySelectorAll("[data-story-enter]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [loaderData.locale]);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <StoryNav />
      <main ref={storyRef} className="story-sections flex-1">
        <HeroBrief />
        <WorkLedger />
        <ExperienceSection />
        <BlogsSection posts={loaderData.posts} />
        <ContactSection />
      </main>
      <SiteFooter topHref="#brief" />
    </div>
  );
}
