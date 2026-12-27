import { ArrowUpRight, Checkmark, Copy, Warning } from "@carbon/icons-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { getPortfolioContent } from "../data/portfolio";
import { useLocale } from "../lib/i18n";

function ContactMethod({
  href,
  value,
  copyAria,
  copiedMessage,
  failedMessage,
  revealOrder,
}: {
  href: string;
  value: string;
  copyAria: string;
  copiedMessage: string;
  failedMessage: string;
  revealOrder: number;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setStatus("idle"), 2400);
  };

  const Icon = { idle: Copy, copied: Checkmark, failed: Warning }[status];
  const iconContent = <Icon size={20} aria-hidden="true" />;
  const message = {
    idle: "",
    copied: copiedMessage,
    failed: failedMessage,
  }[status];

  return (
    <div
      className="contact-method"
      data-story-enter="stagger"
      style={{ "--enter-order": revealOrder } as CSSProperties}
    >
      <a href={href} lang="en" className="contact-value">
        {value}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="contact-copy wipe-btn"
        aria-label={copyAria}
      >
        <span className="wipe-btn-base">{iconContent}</span>
        <span className="wipe-btn-wipe" aria-hidden="true" inert>
          <span className="wipe-btn-reveal">
            <span className="wipe-btn-reveal-content">{iconContent}</span>
          </span>
        </span>
      </button>

      <span className="sr-only" role="status">
        {message}
      </span>
    </div>
  );
}

export function ContactSection() {
  const locale = useLocale();
  const { siteMeta, contact } = getPortfolioContent(locale);

  return (
    <section id="contact" tabIndex={-1} className="contact-chapter scroll-mt-14">
      <div className="chapter-shell">
        <h2 className="chapter-title" data-story-enter="reveal">
          {contact.title}
        </h2>

        <div className="contact-address" data-story-enter>
          <ContactMethod
            href={`mailto:${siteMeta.email}`}
            value={siteMeta.email}
            copyAria={contact.email.copyAria}
            copiedMessage={contact.email.copied}
            failedMessage={contact.email.failed}
            revealOrder={0}
          />
          <ContactMethod
            href={`tel:${siteMeta.phone.replaceAll(" ", "")}`}
            value={siteMeta.phone}
            copyAria={contact.phone.copyAria}
            copiedMessage={contact.phone.copied}
            failedMessage={contact.phone.failed}
            revealOrder={1}
          />
        </div>

        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
          data-story-enter="stagger"
          style={{ "--enter-order": 2 } as CSSProperties}
        >
          <p className="text-sm text-muted">
            {siteMeta.location}
            {siteMeta.availability ? ` · ${siteMeta.availability}` : ""}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {siteMeta.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                lang="en"
                className="u-link label inline-flex min-h-10 items-center gap-1.5 text-muted hover:text-fg"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
