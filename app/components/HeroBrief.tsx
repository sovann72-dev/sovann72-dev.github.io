import { ArrowDown, ArrowRight } from "@carbon/icons-react";
import { useRef } from "react";
import { getPortfolioContent } from "../data/portfolio";
import { useLocale } from "../lib/i18n";
import { HeadingGradientText } from "./GradientText";
import { HeroGridBackdrop } from "./HeroGridBackdrop";

export function HeroBrief() {
  const sectionRef = useRef<HTMLElement>(null);
  const locale = useLocale();
  const { siteMeta, hero } = getPortfolioContent(locale);

  const primaryActionContent = (
    <>
      <span>{hero.primaryAction}</span>
      <ArrowDown size={16} aria-hidden="true" />
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="brief"
      tabIndex={-1}
      className="hero-chapter relative isolate flex items-center overflow-x-clip border-b border-line scroll-mt-14"
    >
      <HeroGridBackdrop
        sectionRef={sectionRef}
        pauseLabel={hero.pauseMotion}
        playLabel={hero.playMotion}
      />

      <div className="chapter-shell relative z-10 w-full">
        {siteMeta.availability && (
          <p className="mb-4">
            <a
              href="#contact"
              className="u-link label inline-flex min-h-10 items-center gap-2.5 text-fg hover:text-accent"
            >
              <span
                className="size-1.5 shrink-0 border border-accent bg-accent"
                aria-hidden="true"
              />
              <span>{siteMeta.availability}</span>
            </a>
          </p>
        )}

        <h1
          id="story-start"
          tabIndex={-1}
          className="chapter-title text-fg"
          data-story-enter
        >
          <HeadingGradientText>{siteMeta.role}</HeadingGradientText>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          {hero.subline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2">
          <a href="#work" className="wipe-btn">
            <span className="wipe-btn-base">{primaryActionContent}</span>
            <span className="wipe-btn-wipe" aria-hidden="true" inert>
              <span className="wipe-btn-reveal">
                <span className="wipe-btn-reveal-content">
                  {primaryActionContent}
                </span>
              </span>
            </span>
          </a>

          <a
            href="#experience"
            className="u-link label inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg"
          >
            <span>{hero.secondaryAction}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
