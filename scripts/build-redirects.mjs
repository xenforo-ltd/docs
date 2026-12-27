// Redirects the old URLs to the pages that replace them:
// node scripts/build-redirects.mjs [--strict] [--out <file>] [--docs <dir>] [--old-urls <file>] [--check-api]
// --out writes a Cloudflare `_redirects` file. By default findings are only
// printed. With --strict, any finding fails. --check-api needs the generated API
// reference in `docs/api/`, as in a build; without it, every `/api` URL passes.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { listPages, readFrontMatter } from "./check-coverage.mjs";
import { normalizeUrl } from "./list-site-urls.mjs";

/**
 * @typedef {object} Conflict
 * @property {string} url
 * @property {string[]} pages
 */

/**
 * @typedef {object} Invalid
 * @property {string} page Path of the page, relative to the docs directory.
 * @property {string} reason
 */

/**
 * @typedef {object} Redirects
 * @property {string[]} lines `<old> <new> 301`, sorted by old URL, each followed
 * by the same rule for `<old>/`.
 * @property {string[]} unmapped Old URLs that no page serves or replaces.
 * @property {Conflict[]} conflicts URLs that more than one page replaces.
 * @property {Invalid[]} invalid Pages that can't be fully used.
 */

/** Cloudflare's limit on static rules in `_redirects`. */
const MAX_REDIRECTS = 2000;

/** How many unmapped URLs report mode names. */
const EXAMPLES = 5;

/** Without `*` and `:`, which Cloudflare reads as splats and placeholders. */
const URL_PATH = /^\/[\w.~%/-]*$/;

/** `01-intro` is served as `intro`; a version such as `2.3-notes` is kept. */
const NUMBER_PREFIX = /(?:^|\/)\d+\s*[-_.]+\s*[^-_.\d\s]/;

/**
 * The URLs of the API reference that a build generates in `docs/api/`.
 *
 * @param {string} docsDir
 * @returns {Set<string>}
 */
function listApiUrls(docsDir) {
  const apiDir = path.join(docsDir, "api");

  return new Set(
    readdirSync(apiDir, { recursive: true, encoding: "utf8" })
      .map((file) => file.split(path.sep).join("/"))
      .filter((file) => file.endsWith(".mdx"))
      .map((file) =>
        pageUrl(
          `api/${file}`,
          readFrontMatter(readFileSync(path.join(apiDir, file), "utf8")),
        ),
      ),
  );
}

/**
 * Whether the site serves a URL without a page of ours: the home page, the
 * search page or the generated API reference. Without a list of the reference's
 * URLs, every `/api` URL counts.
 *
 * @param {string} url
 * @param {Set<string> | null} apiUrls
 * @returns {boolean}
 */
function isKept(url, apiUrls) {
  return (
    url === "/" ||
    url === "/search" ||
    (apiUrls ? apiUrls.has(url) : /^\/api(\/|$)/.test(url))
  );
}

/**
 * The URL Docusaurus serves a page at, with `routeBasePath: "/"`.
 *
 * @param {string} page Path of the page, relative to the docs directory.
 * @param {Record<string, unknown>} frontMatter
 * @returns {string}
 */
function pageUrl(page, { slug, id }) {
  const { dir, name } = path.posix.parse(page);

  if (typeof slug === "string" && slug) {
    return normalizeUrl(path.posix.resolve("/", dir, slug));
  }

  // `index`, `README` and `x/x` are the page of their folder.
  const isFolderPage = ["index", "readme", path.posix.basename(dir)]
    .map((candidate) => candidate.toLowerCase())
    .includes(name.toLowerCase());

  return normalizeUrl(
    isFolderPage
      ? dir
      : path.posix.join(dir, typeof id === "string" ? id : name),
  );
}

/**
 * @param {{ docsDir: string, oldUrlsPath: string, checkApi?: boolean }} options
 * @returns {Redirects}
 */
export function buildRedirects({ docsDir, oldUrlsPath, checkApi = false }) {
  const oldUrls = readFileSync(oldUrlsPath, "utf8")
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => normalizeUrl(line.trim()));

  const apiUrls = checkApi ? listApiUrls(docsDir) : null;
  /** @type {Set<string>} */
  const served = new Set();
  /** @type {Map<string, Map<string, string>>} Old URL to page to new URL. */
  const replaced = new Map();
  /** @type {Invalid[]} */
  const invalid = [];

  for (const page of listPages(docsDir)) {
    let frontMatter;
    try {
      frontMatter = readFrontMatter(
        readFileSync(path.join(docsDir, page), "utf8"),
      );
    } catch (error) {
      const [message] = String(error).split("\n");
      invalid.push({ page, reason: `invalid front matter: ${message}` });
      continue;
    }

    // The production build leaves drafts out.
    if (frontMatter.draft === true) {
      continue;
    }

    if (NUMBER_PREFIX.test(page)) {
      invalid.push({ page, reason: "number prefixes aren't supported" });
      continue;
    }

    const url = pageUrl(page, frontMatter);
    served.add(url);
    if (!URL_PATH.test(url)) {
      invalid.push({ page, reason: `not a URL path: ${JSON.stringify(url)}` });
    }

    const replaces = frontMatter.replaces ?? [];
    if (!Array.isArray(replaces)) {
      invalid.push({ page, reason: "replaces is not a list" });
      continue;
    }

    for (const value of /** @type {unknown[]} */ (replaces)) {
      if (typeof value !== "string" || !URL_PATH.test(value)) {
        invalid.push({
          page,
          reason: `not a URL path: ${JSON.stringify(value)}`,
        });
        continue;
      }

      const old = normalizeUrl(value);
      const pages =
        replaced.get(old) ?? /** @type {Map<string, string>} */ (new Map());
      replaced.set(old, pages.set(page, url));
    }
  }

  /** @type {string[]} */
  const lines = [];
  /** @type {Conflict[]} */
  const conflicts = [];

  for (const [old, pages] of [...replaced].sort(([a], [b]) =>
    a < b ? -1 : 1,
  )) {
    if (pages.size > 1) {
      conflicts.push({ url: old, pages: [...pages.keys()] });
    } else if (!served.has(old) && !isKept(old, apiUrls)) {
      for (const url of pages.values()) {
        if (URL_PATH.test(url)) {
          // Cloudflare matches the path exactly, so each form needs a rule.
          lines.push(`${old} ${url} 301`, `${old}/ ${url} 301`);
        }
      }
    }
  }

  if (lines.length > MAX_REDIRECTS) {
    throw new Error(
      `${String(lines.length)} redirect rules, over Cloudflare's limit of ${String(MAX_REDIRECTS)}`,
    );
  }

  return {
    lines,
    unmapped: oldUrls.filter(
      (url) => !served.has(url) && !replaced.has(url) && !isKept(url, apiUrls),
    ),
    conflicts,
    invalid,
  };
}

/** @param {string[]} args */
function main(args) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const { values } = parseArgs({
    args,
    options: {
      strict: { type: "boolean", default: false },
      "check-api": { type: "boolean", default: false },
      out: { type: "string" },
      docs: { type: "string", default: path.join(root, "docs") },
      "old-urls": {
        type: "string",
        default: path.join(root, "data/old-urls.txt"),
      },
    },
  });
  const { lines, unmapped, conflicts, invalid } = buildRedirects({
    docsDir: values.docs,
    oldUrlsPath: values["old-urls"],
    checkApi: values["check-api"],
  });

  if (values.out) {
    writeFileSync(values.out, lines.map((line) => `${line}\n`).join(""));
  }

  console.log(
    [
      `Redirects: ${String(lines.length / 2)} old URLs, ${String(lines.length)} rules`,
      `  unmapped old URLs: ${String(unmapped.length)}`,
      `  URLs replaced by more than one page: ${String(conflicts.length)}`,
      `  invalid pages or entries: ${String(invalid.length)}`,
    ].join("\n"),
  );

  for (const { page, reason } of invalid) {
    console.log(`${page}: ${reason}`);
  }
  for (const { url, pages } of conflicts) {
    console.log(`${url}: replaced by ${pages.join(", ")}`);
  }
  for (const url of values.strict ? unmapped : unmapped.slice(0, EXAMPLES)) {
    console.log(`unmapped: ${url}`);
  }

  if (
    values.strict &&
    (unmapped.length || conflicts.length || invalid.length)
  ) {
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
