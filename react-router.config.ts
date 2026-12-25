import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Config } from "@react-router/dev/config";
import { parseBlogSource } from "./app/lib/blog-source";
import { DEFAULT_LOCALE, localizePath, SUPPORTED_LOCALES } from "./app/lib/i18n";

const projectDirectory = fileURLToPath(new URL("./", import.meta.url));

export default {
  // Keep the server available for legacy redirects and 404 responses.
  ssr: true,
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
      ...getStaticPaths().filter((path) => path !== "/en"),
      ...SUPPORTED_LOCALES.flatMap((locale) =>
        postPaths.map((path) => localizePath(path, locale))
      ),
    ];
  },
} satisfies Config;
