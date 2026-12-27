import { Checkmark, ChevronDown, Translate } from "@carbon/icons-react";
import { type CSSProperties, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { getPortfolioContent } from "../data/portfolio";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  switchLocalePath,
  useLocale,
} from "../lib/i18n";
import { CountryFlag } from "./CountryFlag";

export function LanguageSwitcher() {
  const locale = useLocale();
  const { pathname, search, hash } = useLocation();
  const copy = getPortfolioContent(locale).nav;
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

  const currentMeta = LOCALE_META[locale];

  return (
    <details
      ref={disclosureRef}
      className="dropdown-disclosure lang-switcher group relative h-full"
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
      <summary
        aria-label={`${copy.languageAria}: ${currentMeta.nativeName}`}
        className="flex h-full cursor-pointer list-none items-center gap-1.5 px-2 text-muted transition-colors hover:text-fg focus-visible:outline-offset-[-2px] [&::-webkit-details-marker]:hidden"
      >
        <Translate size={16} aria-hidden="true" />
        <span lang="en" className="label tabular">
          {currentMeta.codeLabel}
        </span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="group-open:rotate-180"
        />
      </summary>

      <ul
        aria-label={copy.languageAria}
        className="dropdown-menu absolute right-0 top-full z-50 hidden min-w-[13rem] divide-y divide-line overflow-clip border border-line bg-surface group-open:block"
      >
        {SUPPORTED_LOCALES.map((loc, index) => {
          const meta = LOCALE_META[loc];
          const isCurrent = loc === locale;
          const optionContent = (
            <>
              <span className="flex items-center gap-2.5">
                <span lang="en" className="lang-option-code label tabular">
                  {meta.codeLabel}
                </span>
                <span className="lang-option-name">{meta.nativeName}</span>
              </span>
              {isCurrent && (
                <Checkmark
                  size={14}
                  aria-hidden="true"
                  className="lang-option-check shrink-0"
                />
              )}
            </>
          );

          return (
            <li
              key={loc}
              className="dropdown-option-item"
              style={{ "--dropdown-option-order": index } as CSSProperties}
            >
              <Link
                to={switchLocalePath(pathname, loc, search, hash)}
                lang={loc}
                hrefLang={meta.hreflang}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => {
                  if (disclosureRef.current) {
                    disclosureRef.current.open = false;
                  }
                }}
                className={`lang-option${isCurrent ? " lang-option--current" : ""}`}
                data-locale={loc}
              >
                <span className="lang-option-base">
                  <span
                    className="lang-option-bg lang-option-bg--idle"
                    aria-hidden="true"
                  >
                    <CountryFlag locale={loc} className="lang-option-flag" />
                    <span className="lang-option-scrim lang-option-scrim--idle" />
                  </span>
                  <span className="lang-option-label">{optionContent}</span>
                </span>

                <span className="lang-option-wipe" aria-hidden="true" inert>
                  <span className="lang-option-reveal">
                    <span className="lang-option-reveal-content">
                      <span className="lang-option-bg lang-option-bg--color">
                        <CountryFlag locale={loc} className="lang-option-flag" />
                        <span className="lang-option-scrim lang-option-scrim--color" />
                      </span>
                      <span className="lang-option-label">{optionContent}</span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
