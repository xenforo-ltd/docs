// Lists the URL of every page in a built site: node scripts/list-site-urls.mjs <build-dir>
import { readdirSync } from "node:fs";
import path from "node:path";

/**
 * Normalizes a URL path. A route named `index`, such as `/api/index`, is kept;
 * only the `index.html` filename collapses to its directory.
 *
 * @param {string} urlPath
 * @returns {string}
 */
export function normalizeUrl(urlPath) {
  const normalized = `/${urlPath}`
    .replace(/\/{2,}/g, "/")
    .replace(/\/index\.html$|\.html$/, "")
    .replace(/\/$/, "");

  return normalized || "/";
}

/**
 * @param {string} buildDir
 * @returns {string[]}
 */
export function listSiteUrls(buildDir) {
  const files = readdirSync(buildDir, { recursive: true, encoding: "utf8" })
    .map((file) => file.split(path.sep).join("/"))
    .filter(
      (file) =>
        file.endsWith(".html") &&
        file !== "404.html" &&
        !file.startsWith("assets/"),
    );
  const pages = new Set(files);

  return files
    .map((file) => {
      // With `trailingSlash: false`, `x/index.html` beside `x.html` is the
      // page `/x/index`, not a second copy of `/x`.
      const isIndexRoute =
        file.endsWith("/index.html") &&
        pages.has(file.replace(/\/index\.html$/, ".html"));

      return normalizeUrl(isIndexRoute ? file.slice(0, -".html".length) : file);
    })
    .sort();
}

if (import.meta.main) {
  const [buildDir] = process.argv.slice(2);

  if (!buildDir) {
    console.error("Usage: node scripts/list-site-urls.mjs <build-dir>");
    process.exit(1);
  }

  console.log(listSiteUrls(buildDir).join("\n"));
}
