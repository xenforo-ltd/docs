// Lists the URL of every page in a built site: node scripts/list-site-urls.mjs <build-dir>
import { readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

/**
 * @param {string} urlPath
 * @returns {string}
 */
export function normalizeUrl(urlPath) {
  const normalized = `/${urlPath}`
    .replace(/\/{2,}/g, "/")
    .replace(/\/$/, "")
    .replace(/\.html$/, "")
    .replace(/\/index$/, "");

  return normalized || "/";
}

/**
 * @param {string} buildDir
 * @returns {string[]}
 */
export function listSiteUrls(buildDir) {
  const urls = readdirSync(buildDir, { recursive: true, encoding: "utf8" })
    .map((file) => file.split(path.sep).join("/"))
    .filter(
      (file) =>
        file.endsWith(".html") &&
        file !== "404.html" &&
        !file.startsWith("assets/"),
    )
    .map(normalizeUrl);

  return [...new Set(urls)].sort();
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [buildDir] = process.argv.slice(2);

  if (!buildDir) {
    console.error("Usage: node scripts/list-site-urls.mjs <build-dir>");
    process.exit(1);
  }

  console.log(listSiteUrls(buildDir).join("\n"));
}
