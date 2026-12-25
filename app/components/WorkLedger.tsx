import type { CSSProperties } from "react";
import { getPortfolioContent } from "../data/portfolio";
import { useLocale } from "../lib/i18n";

export function WorkLedger() {
  const locale = useLocale();
  const work = getPortfolioContent(locale).work;

  return (
    <section
      id="work"
      tabIndex={-1}
      className="work-chapter scroll-mt-14 border-b border-line"
    >
      <div className="chapter-shell">
        <h2 className="chapter-title" data-story-enter>
          {work.title}
        </h2>

        {work.entries.length ? (
          <ul className="mt-10 grid gap-y-8 md:grid-cols-2 md:gap-x-16 md:gap-y-10 lg:mt-14">
            {work.entries.map((entry, index) => (
              <li
                key={entry.id}
                className="work-card flex min-w-0 flex-col border-t border-line pt-5"
                style={{ "--work-card-order": index % 2 } as CSSProperties}
                data-story-enter
              >
                <h3
                  lang="en"
                  className="text-xl leading-tight font-semibold tracking-[-0.025em] text-fg"
                >
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">
                  {entry.summary}
                </p>
                {entry.image && (
                  <div className="mt-auto pt-4">
                    <div className="aspect-video overflow-hidden border border-line bg-surface">
                      <img
                        src={entry.image.src}
                        alt={entry.image.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-base text-muted">{work.emptyState}</p>
        )}
      </div>
    </section>
  );
}
