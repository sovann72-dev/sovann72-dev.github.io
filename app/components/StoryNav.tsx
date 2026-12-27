import { ChevronDown } from "@carbon/icons-react";
import { type CSSProperties, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { getPortfolioContent } from "../data/portfolio";
import { localizePath, stripLocalePrefix, useLocale } from "../lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function StoryNav() {
  const { pathname } = useLocation();
  const locale = useLocale();
  const copy = getPortfolioContent(locale);
  const navItems = copy.nav.items;

  const basePath = stripLocalePrefix(pathname);
  const isHome = basePath === "/";
  const isBlogsIndex = basePath === "/blogs";
  const isBlogsArticle = basePath.startsWith("/blogs/");

  const navRef = useRef<HTMLElement>(null);
  const disclosureRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const disclosure = disclosureRef.current;
    if (!disclosure) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !disclosure.contains(event.target)) {
        disclosure.open = false;
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const nav = navRef.current;
    if (!nav) return;

    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a"));
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    const lastSection = sections.at(-1);
    const scroller = document.documentElement;
    if (!lastSection) return;
    const sectionsFromEnd = [...sections].reverse();

    let frame: number | null = null;
    let currentLinks: HTMLAnchorElement[] = [];

    const syncCurrent = () => {
      frame = null;
      const readingLine = nav.getBoundingClientRect().bottom + 1;
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      const reachedEnd =
        scrollTop > 0 && scrollHeight - clientHeight - scrollTop <= 1;
      const section = reachedEnd
        ? lastSection
        : sectionsFromEnd.find(
            (item) => item.getBoundingClientRect().top <= readingLine
          );
      const hash = section && `#${section.id}`;
      if (currentLinks[0]?.hash === hash) return;

      currentLinks.forEach((link) => link.removeAttribute("aria-current"));
      currentLinks = links.filter((link) => link.hash === hash);
      currentLinks.forEach((link) => link.setAttribute("aria-current", "location"));
    };

    const scheduleSync = () => {
      frame ??= window.requestAnimationFrame(syncCurrent);
    };

    const observer = new ResizeObserver(scheduleSync);
    sections.forEach((section) => observer.observe(section));
    syncCurrent();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      if (frame !== null) window.cancelAnimationFrame(frame);
      currentLinks.forEach((link) => link.removeAttribute("aria-current"));
    };
  }, [isHome, locale, navItems]);

  const inlineLinkClassName =
    "story-nav-link flex min-h-11 items-center px-3 text-sm focus-visible:outline-offset-[-2px]";
  const dropdownLinkClassName = "story-nav-link dropdown-option";

  const renderLinks = (options?: { inDropdown?: boolean; onClick?: () => void }) => {
    const inDropdown = options?.inDropdown ?? false;
    const onClick = options?.onClick;
    const linkClassName = inDropdown ? dropdownLinkClassName : inlineLinkClassName;

    return navItems.map((item, index) => {
      const itemProps = inDropdown
        ? {
            className: "dropdown-option-item",
            style: { "--dropdown-option-order": index } as CSSProperties,
          }
        : undefined;

      if (isHome) {
        return (
          <li key={item.id} {...itemProps}>
            <a href={`#${item.id}`} className={linkClassName} onClick={onClick}>
              {item.label}
            </a>
          </li>
        );
      }

      const isBlogsItem = item.id === "blogs";
      const to = isBlogsItem
        ? localizePath("/blogs", locale)
        : localizePath(`/#${item.id}`, locale);

      return (
        <li key={item.id} {...itemProps}>
          <Link
            to={to}
            aria-current={isBlogsItem && isBlogsIndex ? "page" : undefined}
            data-active={isBlogsItem && isBlogsArticle ? "true" : undefined}
            className={linkClassName}
            onClick={onClick}
          >
            {item.label}
          </Link>
        </li>
      );
    });
  };

  return (
    <>
      <a href="#story-start" className="skip-link">
        {copy.nav.skipToContent}
      </a>

      <header className="site-header sticky top-0 z-40 border-b border-line bg-bg">
        <div className="mx-auto flex h-14 max-w-[78rem] items-center justify-between gap-2 px-4 sm:px-8">
          {isHome ? (
            <a
              href="#brief"
              lang="en"
              className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold"
            >
              {copy.siteMeta.name}
            </a>
          ) : (
            <Link
              to={localizePath("/", locale)}
              lang="en"
              className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold"
            >
              {copy.siteMeta.name}
            </Link>
          )}

          <div className="flex h-full items-center gap-2 sm:gap-3">
            <nav
              ref={navRef}
              aria-label={isHome ? copy.nav.sectionsAria : copy.nav.primaryAria}
              className="self-stretch"
            >
              <ul className="hidden h-full flex-nowrap items-center gap-2 whitespace-nowrap lg:flex">
                {renderLinks()}
              </ul>

              <details
                ref={disclosureRef}
                className="dropdown-disclosure group relative h-full lg:hidden"
                onKeyDown={(event) => {
                  const disclosure = event.currentTarget;
                  if (event.key !== "Escape" || !disclosure.open) return;
                  event.preventDefault();
                  disclosure.open = false;
                  disclosure.querySelector("summary")?.focus();
                }}
                onBlur={(event) => {
                  if (
                    event.relatedTarget &&
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    event.currentTarget.open = false;
                  }
                }}
              >
                <summary className="flex h-full cursor-pointer list-none items-center gap-2 px-2 text-sm text-muted transition-colors hover:text-fg focus-visible:outline-offset-[-2px] [&::-webkit-details-marker]:hidden">
                  {isHome ? copy.nav.sectionsMenu : copy.nav.menu}
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="group-open:rotate-180"
                  />
                </summary>

                <ul className="dropdown-menu absolute right-0 top-full z-50 hidden max-h-[calc(100dvh-3.5rem)] min-w-[11rem] overflow-clip border border-line bg-surface group-open:block">
                  {renderLinks({
                    inDropdown: true,
                    onClick: () => {
                      if (disclosureRef.current) disclosureRef.current.open = false;
                    },
                  })}
                </ul>
              </details>
            </nav>

            <span className="h-4 w-px shrink-0 bg-line" aria-hidden="true" />

            <LanguageSwitcher />
          </div>
        </div>
      </header>
    </>
  );
}
