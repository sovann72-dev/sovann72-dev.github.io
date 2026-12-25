import { Moon, Sun } from "@carbon/icons-react";
import { useEffect } from "react";
import { SITE_META } from "../data/portfolio";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getRenderedScheme(): "light" | "dark" {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  const content = meta?.content?.trim();
  if (content === "light" || content === "dark") {
    return content;
  }
  return getSystemScheme();
}

function applyColorSchemeMeta(value: "light" | "dark" | null) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = value ?? "light dark";
  }
}

export function SiteHeader() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : null;
      applyColorSchemeMeta(next);
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleThemeToggle = () => {
    const current = getRenderedScheme();
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    if (target !== system) {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Storage may be blocked; still apply the scheme for this session.
      }
      applyColorSchemeMeta(target);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors.
      }
      applyColorSchemeMeta(null);
    }
  };

  return (
    <>
      <a href="#story-start" className="skip-link">
        Skip to main content
      </a>

      <div className="scroll-progress-bar" aria-hidden="true" />

      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="mx-auto flex h-14 max-w-[78rem] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 xl:pl-56">
          <div className="flex min-w-0 items-baseline gap-3">
            <a
              href="#brief"
              className="label inline-flex min-h-9 shrink-0 items-center text-[11px] text-fg transition-colors hover:text-accent sm:text-xs"
            >
              {SITE_META.name}
            </a>
            <span
              className="hidden text-xs text-muted md:inline"
              aria-hidden="true"
            >
              /
            </span>
            <span className="hidden text-xs text-muted md:inline">
              {SITE_META.role}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-7">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-3 sm:gap-7">
                <li>
                  <a
                    href="#experience"
                    className="u-link label inline-flex min-h-9 items-center text-[11px] text-muted hover:text-fg sm:text-xs"
                  >
                    Experience
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    className="u-link label inline-flex min-h-9 items-center text-[11px] text-muted hover:text-fg sm:text-xs"
                  >
                    Work
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="u-link label inline-flex min-h-9 items-center text-[11px] text-muted hover:text-fg sm:text-xs"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              onClick={handleThemeToggle}
              className="inline-flex min-h-9 min-w-9 shrink-0 cursor-pointer items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-fg"
            >
              <span className="theme-opt-dark items-center justify-center">
                <span className="sr-only">Switch to dark theme</span>
                <Moon size={16} aria-hidden="true" />
              </span>
              <span className="theme-opt-light items-center justify-center">
                <span className="sr-only">Switch to light theme</span>
                <Sun size={16} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
