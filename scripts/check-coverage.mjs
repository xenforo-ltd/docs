// Checks that the docs cover every inventory item:
// node scripts/check-coverage.mjs [--strict] [--docs <dir>] [--inventory <file>]
// By default it prints counts and passes. With --strict, any finding fails.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parse } from "yaml";

/**
 * @typedef {object} Finding
 * @property {string} page Path of the page, relative to the docs directory.
 * @property {unknown} id The `covers` value at fault, or `null`.
 * @property {string} reason
 */

/**
 * @typedef {object} BadType
 * @property {string} page
 * @property {unknown} type
 */

/**
 * @typedef {object} Duplicate
 * @property {string} id
 * @property {string[]} pages
 */

/**
 * @typedef {object} Coverage
 * @property {string[]} uncovered Inventory ids that no page covers.
 * @property {Finding[]} unknown Pages with front matter that can't be used.
 * @property {string[]} missingType Pages without a `type`.
 * @property {BadType[]} badType Pages whose `type` isn't a page type.
 * @property {Duplicate[]} duplicated Inventory ids with more than one home.
 * @property {number} pages Pages with a page type.
 * @property {number} items Items in the inventory.
 */

const PAGE_TYPES = new Set([
  "tutorial",
  "how-to",
  "troubleshooting",
  "explanation",
  "reference",
]);

/** How many duplicates report mode names. */
const EXAMPLES = 5;

/**
 * The pages under `docsDir`, without the generated API pages and the partials
 * that Docusaurus doesn't publish.
 *
 * @param {string} docsDir
 * @returns {string[]}
 */
export function listPages(docsDir) {
  return readdirSync(docsDir, { recursive: true, encoding: "utf8" })
    .map((file) => file.split(path.sep).join("/"))
    .filter(
      (file) =>
        /\.mdx?$/.test(file) &&
        !file.startsWith("api/") &&
        !file.split("/").some((part) => part.startsWith("_")),
    )
    .sort();
}

/**
 * @param {string} content
 * @returns {Record<string, unknown>}
 */
export function readFrontMatter(content) {
  const match = /^---[ \t]*\r?\n((?:.*\r?\n)*?)---[ \t]*(?:\r?\n|$)/.exec(
    content.replace(/^\uFEFF/, ""),
  );
  /** @type {unknown} */
  const data = match ? parse(match[1]) : null;

  return /** @type {Record<string, unknown>} */ (data ?? {});
}

/**
 * Each inventory id needs exactly one home page. Only pages with a page type
 * count towards coverage, but `covers` is validated on every page.
 *
 * @param {{ docsDir: string, inventoryPath: string }} paths
 * @returns {Coverage}
 */
export function checkCoverage({ docsDir, inventoryPath }) {
  /** @type {unknown} */
  const json = JSON.parse(readFileSync(inventoryPath, "utf8"));
  const inventory = /** @type {{ items: { id: string }[] }} */ (json);
  const ids = new Set(inventory.items.map((item) => item.id));

  /** @type {Map<string, string[]>} */
  const covered = new Map();
  /** @type {Finding[]} */
  const unknown = [];
  /** @type {string[]} */
  const missingType = [];
  /** @type {BadType[]} */
  const badType = [];
  let pages = 0;

  for (const page of listPages(docsDir)) {
    let frontMatter;
    try {
      frontMatter = readFrontMatter(
        readFileSync(path.join(docsDir, page), "utf8"),
      );
    } catch (error) {
      const [message] = String(error).split("\n");
      unknown.push({
        page,
        id: null,
        reason: `invalid front matter: ${message}`,
      });
      continue;
    }

    const { type } = frontMatter;
    const typed = typeof type === "string" && PAGE_TYPES.has(type);
    if (typed) {
      pages++;
    } else if (type) {
      badType.push({ page, type });
    } else {
      missingType.push(page);
    }

    const covers = frontMatter.covers ?? [];
    if (!Array.isArray(covers)) {
      unknown.push({ page, id: covers, reason: "covers is not a list" });
      continue;
    }

    const seen = new Set();
    for (const id of /** @type {unknown[]} */ (covers)) {
      if (typeof id !== "string") {
        unknown.push({ page, id, reason: "not a string" });
      } else if (seen.has(id)) {
        unknown.push({ page, id, reason: "listed twice on this page" });
      } else if (!ids.has(id)) {
        unknown.push({ page, id, reason: "not in the inventory" });
      } else if (typed) {
        covered.set(id, [...(covered.get(id) ?? []), page]);
      }
      seen.add(id);
    }
  }

  return {
    uncovered: [...ids].filter((id) => !covered.has(id)),
    unknown,
    missingType,
    badType,
    duplicated: [...covered]
      .filter(([, homes]) => homes.length > 1)
      .map(([id, homes]) => ({ id, pages: homes })),
    pages,
    items: ids.size,
  };
}

/** @param {string[]} args */
function main(args) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const { values } = parseArgs({
    args,
    options: {
      strict: { type: "boolean", default: false },
      docs: { type: "string", default: path.join(root, "docs") },
      inventory: {
        type: "string",
        default: path.join(root, "data/inventory/2.3.json"),
      },
    },
  });
  const result = checkCoverage({
    docsDir: values.docs,
    inventoryPath: values.inventory,
  });

  console.log(
    [
      `Coverage of ${String(result.items)} inventory items by ${String(result.pages)} pages:`,
      `  uncovered items: ${String(result.uncovered.length)}`,
      `  unknown ids: ${String(result.unknown.length)}`,
      `  ids covered by more than one page: ${String(result.duplicated.length)}`,
      `  unrecognized types: ${String(result.badType.length)}`,
      `  ${values.strict ? "pages without a type" : "legacy (no type)"}: ${String(result.missingType.length)}`,
    ].join("\n"),
  );

  for (const { page, id, reason } of result.unknown) {
    const value = typeof id === "string" ? id : JSON.stringify(id);
    console.log(`${page}: ${value} (${reason})`);
  }

  for (const { page, type } of result.badType) {
    console.log(`${page}: unrecognized type ${JSON.stringify(type)}`);
  }
  const duplicates = values.strict
    ? result.duplicated
    : result.duplicated.slice(0, EXAMPLES);
  for (const { id, pages } of duplicates) {
    console.log(`${id}: covered by ${pages.join(", ")}`);
  }

  if (!values.strict) {
    return;
  }

  for (const page of result.missingType) {
    console.log(`${page}: no type`);
  }
  for (const id of result.uncovered) {
    console.log(`uncovered: ${id}`);
  }

  if (
    result.uncovered.length ||
    result.unknown.length ||
    result.missingType.length ||
    result.badType.length ||
    result.duplicated.length
  ) {
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
