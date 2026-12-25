import { globSync, readFileSync } from "node:fs";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Config } from "@react-router/dev/config";
import { parseBlogSource } from "./app/lib/blog-source";
import { DEFAULT_LOCALE, localizePath, SUPPORTED_LOCALES } from "./app/lib/i18n";

const projectDirectory = fileURLToPath(new URL("./", import.meta.url));
const ssr = process.env.BUILD_SSR === "true";

export default {
  basename: `${(process.env.VITE_BASE_PATH ?? "").replace(/\/+$/, "")}/`,
  ssr,
  async buildEnd({ reactRouterConfig, viteConfig }) {
    if (ssr) return;

    const buildDirectory = resolve(viteConfig.root, reactRouterConfig.buildDirectory);
    const clientDirectory = join(buildDirectory, "client");
    const basename = viteConfig.base;

    if (basename !== "/") {
      // Pages mounts the artifact at the basename. Publish route files at the artifact root.
      const prerenderDirectory = join(clientDirectory, basename);
      const files = globSync(["**/index.html", "**/*.data"], {
        cwd: prerenderDirectory,
      });
      // Move shallower paths first if the basename also matches a route directory.
      for (const file of files.sort((a, b) => a.length - b.length)) {
        const destination = join(clientDirectory, file);
        await mkdir(dirname(destination), { recursive: true });
        await rename(join(prerenderDirectory, file), destination);
      }
    }

    await rm(join(clientDirectory, "__spa-fallback.html"), { force: true });
    await writeFile(join(clientDirectory, "404.html"), `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Page not found</title>
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <a href="${basename}">Back to the portfolio</a>
    </main>
  </body>
</html>
`);
    await rm(join(buildDirectory, "server"), { recursive: true, force: true });
  },
  prerender({ getStaticPaths }) {
    const slugStatuses = new Map<
      string,
      { defaultStatus?: string; anyStatus?: string }
    >();
    for (const file of globSync("content/blogs/**/*.md", {
      cwd: projectDirectory,
    })) {
      const raw = readFileSync(join(projectDirectory, file), "utf8");
      const parsed = parseBlogSource(file, raw);
      const entry = slugStatuses.get(parsed.slug) ?? {};
      if (parsed.locale === DEFAULT_LOCALE && parsed.data.status) {
        entry.defaultStatus = parsed.data.status;
      }
      if (parsed.data.status) {
        entry.anyStatus = parsed.data.status;
      }
      slugStatuses.set(parsed.slug, entry);
    }

    const postPaths = [...slugStatuses.entries()]
      .filter(
        ([, status]) =>
          (status.defaultStatus ?? status.anyStatus ?? "published") ===
          "published"
      )
      .map(([slug]) => slug)
      .sort()
      .map((slug) => `/blogs/${encodeURIComponent(slug)}`);
    return [
      ...getStaticPaths().filter((path) => !ssr || path !== "/en"),
      ...SUPPORTED_LOCALES.flatMap((locale) =>
        postPaths.map((path) => localizePath(path, locale))
      ),
      ...(ssr ? [] : ["/en/blogs", ...postPaths.map((path) => `/en${path}`)]),
    ];
  },
} satisfies Config;
