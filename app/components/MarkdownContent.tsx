import { Close, Maximize } from "@carbon/icons-react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router";
import { getPortfolioContent } from "../data/portfolio";
import { localizePath, type Locale, useLocale } from "../lib/i18n";
import type { InlineNode, MarkdownBlock } from "../lib/markdown";

interface MediaPreview {
  src: string;
  alt: string;
  caption?: string;
}

const VIEW_TRANSITION_MEDIA_NAME = "blog-media-active";

let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

function resolveMediaSrc(src: string): string {
  if (src.startsWith("/")) {
    return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;
  }
  return src;
}

function renderInline(nodes: InlineNode[], locale: Locale) {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return <Fragment key={index}>{node.value}</Fragment>;
      case "strong":
        return <strong key={index}>{node.value}</strong>;
      case "em":
        return <em key={index}>{node.value}</em>;
      case "del":
        return <del key={index}>{node.value}</del>;
      case "code":
        return (
          <code key={index} lang="en">
            {node.value}
          </code>
        );
      case "link":
        if (node.href.startsWith("/")) {
          return (
            <Link key={index} to={localizePath(node.href, locale)}>
              {node.label}
            </Link>
          );
        }
        if (node.href.startsWith("#")) {
          return (
            <a key={index} href={node.href}>
              {node.label}
            </a>
          );
        }
        return (
          <a key={index} href={node.href} target="_blank" rel="noreferrer">
            {node.label}
          </a>
        );
    }
  });
}

function supportsMediaViewTransition(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof document.startViewTransition === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function MarkdownContent({
  blocks,
  className = "",
  lang,
}: {
  blocks: MarkdownBlock[];
  className?: string;
  lang?: Locale;
}) {
  const locale = useLocale();
  const blogsCopy = getPortfolioContent(locale).blogs;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerImageRef = useRef<HTMLImageElement | null>(null);
  const [preview, setPreview] = useState<MediaPreview | null>(null);
  const [fallbackMotion, setFallbackMotion] = useState(false);

  useEffect(() => {
    setFallbackMotion(!supportsMediaViewTransition());
  }, []);

  const openPreview = useCallback(
    (nextPreview: MediaPreview, triggerButton: HTMLButtonElement) => {
      const dialog = dialogRef.current;
      const thumbImg = triggerButton.querySelector("img");
      triggerImageRef.current = thumbImg;

      if (!dialog || !supportsMediaViewTransition() || !thumbImg) {
        setPreview(nextPreview);
        return;
      }

      setFallbackMotion(false);
      thumbImg.style.viewTransitionName = VIEW_TRANSITION_MEDIA_NAME;

      const transition = document.startViewTransition(() => {
        thumbImg.style.viewTransitionName = "";
        flushSync(() => {
          setPreview(nextPreview);
        });
        if (!dialog.open) {
          dialog.showModal();
        }
      });

      void transition.finished.finally(() => {
        thumbImg.style.viewTransitionName = "";
        if (dialog.open) {
          closeButtonRef.current?.focus({ preventScroll: true });
        }
      });
    },
    []
  );

  const closeDialog = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || dialog.hasAttribute("data-closing")) return;

    const thumbImg = triggerImageRef.current;
    if (supportsMediaViewTransition() && thumbImg?.isConnected) {
      setFallbackMotion(false);
      const transition = document.startViewTransition(() => {
        dialog.close();
        flushSync(() => {
          setPreview(null);
        });
        thumbImg.style.viewTransitionName = VIEW_TRANSITION_MEDIA_NAME;
      });

      void transition.finished.finally(() => {
        thumbImg.style.viewTransitionName = "";
        triggerImageRef.current = null;
      });
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }

    if (dialog.open) {
      dialog.close();
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!preview || !dialog) return;
    dialog.removeAttribute("data-closing");
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [preview]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        void closeDialog();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closeDialog]);

  const previewHeading = preview?.caption || preview?.alt || blogsCopy.imagePreviewLabel;

  return (
    <>
      <div className={className} lang={lang}>
        {blocks.map((block, index) => {
          switch (block.type) {
            case "heading": {
              const Tag = `h${block.level}` as const;
              return <Tag key={index}>{block.text}</Tag>;
            }
            case "paragraph":
              return <p key={index}>{renderInline(block.content, locale)}</p>;
            case "ul":
              return (
                <ul key={index}>
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{renderInline(item, locale)}</li>
                  ))}
                </ul>
              );
            case "ol":
              return (
                <ol key={index}>
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{renderInline(item, locale)}</li>
                  ))}
                </ol>
              );
            case "blockquote":
              return (
                <blockquote key={index}>
                  {block.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{renderInline(paragraph, locale)}</p>
                  ))}
                </blockquote>
              );
            case "code":
              return (
                <figure key={index} className="blog-code-block" lang="en">
                  {block.lang && (
                    <figcaption className="label text-muted">
                      {block.lang}
                    </figcaption>
                  )}
                  <pre>
                    <code>{block.value}</code>
                  </pre>
                </figure>
              );
            case "media": {
              const resolvedSrc = resolveMediaSrc(block.src);
              const triggerLabel = block.alt
                ? `${blogsCopy.previewImage}: ${block.alt}`
                : blogsCopy.previewImage;

              return (
                <figure key={index} className="blog-media">
                  <div className="blog-media-frame">
                    <button
                      type="button"
                      onClick={(event) =>
                        openPreview(
                          {
                            src: resolvedSrc,
                            alt: block.alt,
                            caption: block.caption,
                          },
                          event.currentTarget
                        )
                      }
                      aria-label={triggerLabel}
                      className="blog-media-trigger"
                    >
                      <img
                        src={resolvedSrc}
                        alt={block.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="blog-media-trigger-badge" aria-hidden="true">
                        <Maximize size={16} />
                      </span>
                    </button>
                  </div>
                  {block.caption && <figcaption>{block.caption}</figcaption>}
                </figure>
              );
            }
            case "hr":
              return <hr key={index} />;
          }
        })}
      </div>

      <dialog
        ref={dialogRef}
        lang={lang}
        aria-label={previewHeading}
        className="blog-media-dialog"
        data-fallback-motion={fallbackMotion ? "true" : undefined}
        onCancel={(event) => {
          event.preventDefault();
          void closeDialog();
        }}
        onClose={() => {
          const dialog = dialogRef.current;
          if (!dialog) {
            setPreview(null);
            return;
          }
          dialog.removeAttribute("data-closing");
          dialog.returnValue = "";

          if (!fallbackMotion) {
            if (!dialog.open) {
              setPreview(null);
            }
            return;
          }

          const animations = dialog.getAnimations();
          if (animations.length === 0) {
            setPreview(null);
            return;
          }

          void Promise.allSettled(
            animations.map((animation) => animation.finished)
          ).then(() => {
            if (!dialog.open) {
              setPreview(null);
            }
          });
        }}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {preview && (
          <div className="blog-media-dialog-surface">
            <div className="blog-media-dialog-bar">
              <p className="blog-media-dialog-title">
                {previewHeading}
              </p>
              <form
                method="dialog"
                className="flex shrink-0"
                onSubmit={(event) => {
                  event.preventDefault();
                  void closeDialog();
                }}
              >
                <button
                  ref={closeButtonRef}
                  type="submit"
                  autoFocus
                  aria-label={blogsCopy.closePreview}
                  title={blogsCopy.closePreview}
                  className="blog-media-dialog-close"
                >
                  <Close size={18} aria-hidden="true" />
                </button>
              </form>
            </div>
            <div className="blog-media-dialog-stage">
              <img
                src={preview.src}
                alt={preview.alt}
                className="blog-media-dialog-image"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
