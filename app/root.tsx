import { ArrowLeft } from "@carbon/icons-react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { HeadingGradientText } from "./components/GradientText";
import { getPortfolioContent } from "./data/portfolio";
import { getLocaleFromPathname, localizePath } from "./lib/i18n";

export const links: Route.LinksFunction = () => [
  {
    rel: "icon",
    type: "image/svg+xml",
    href: `${import.meta.env.BASE_URL}favicon.svg`,
  },
  {
    rel: "preload",
    href: `${import.meta.env.BASE_URL}fonts/switzer-400.woff2`,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: `${import.meta.env.BASE_URL}fonts/switzer-600.woff2`,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700&display=swap",
  },
];

// Minimal inline FOUC-prevention script mapped to <meta name="color-scheme">
const COLOR_SCHEME_INIT_SCRIPT = `try{var v=localStorage.getItem("color-scheme");if(v==="light"||v==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=v;}}catch(e){}`;

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }}
        />

        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);
  const copy = getPortfolioContent(locale).error;

  let message = copy.defaultTitle;
  let details = copy.defaultDetails;
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : copy.defaultTitle;
    details =
      error.status === 404
      ? copy.notFoundDetails
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <p className="label text-accent">{copy.statusLabel}</p>
      <h1 className="display mt-3 text-5xl">
        <HeadingGradientText>{message}</HeadingGradientText>
      </h1>
      <p className="mt-4 text-muted">{details}</p>
      <div className="mt-8">
        <Link
          to={localizePath("/", locale)}
          className="u-link label inline-flex min-h-10 items-center gap-2 text-muted hover:text-fg"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{copy.backHome}</span>
        </Link>
      </div>
      {stack && (
        <pre className="mt-8 overflow-x-auto border border-line bg-surface p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
