import { ArrowUp } from "@carbon/icons-react";
import { getPortfolioContent } from "../data/portfolio";
import { useLocale } from "../lib/i18n";

export function SiteFooter({ topHref = "#story-start" }: { topHref?: string }) {
  const locale = useLocale();
  const { siteMeta, footer } = getPortfolioContent(locale);

  return (
    <footer className="border-t border-line bg-bg text-fg">
      <div className="mx-auto flex max-w-[78rem] flex-wrap items-center justify-between gap-4 px-4 py-10 text-xs text-muted sm:px-8">
        <p className="tabular" lang="en">
          © {new Date().getFullYear()} {siteMeta.name}
        </p>

        <a
          href={topHref}
          className="u-link label inline-flex min-h-9 items-center gap-1.5 text-muted hover:text-fg"
        >
          <span>{footer.top}</span>
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
