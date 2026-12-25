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
 * @typedef {object} Coverage
 * @property {string[]} uncovered Inventory ids that no page covers.
 * @property {Finding[]} unknown Pages with front matter that can't be used.
 * @property {string[]} missingType Pages without a `type`.
 * @property {string[]} duplicated Inventory ids that several pages cover.
 * @property {number} pages Pages with a `type`.
 * @property {number} items Items in the inventory.
 */

/**
 * The pages under `docsDir`, without the generated API pages and the partials
 * that Docusaurus doesn't publish.
 *
 * @param {string} docsDir
 * @returns {string[]}
 */
function listPages(docsDir) {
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
function readFrontMatter(content) {
  const match = /^---[ \t]*\r?\n((?:.*\r?\n)*?)---[ \t]*(?:\r?\n|$)/.exec(
    content.replace(/^\uFEFF/, ""),
  );
  /** @type {unknown} */
  const data = match ? parse(match[1]) : null;

  return /** @type {Record<string, unknown>} */ (data ?? {});
}

/**
 * Only pages with a `type` count towards coverage.
 *
 * @param {{ docsDir: string, inventoryPath: string }} paths
 * @returns {Coverage}
 */
export function checkCoverage({ docsDir, inventoryPath }) {
  /** @type {unknown} */
  const json = JSON.parse(readFileSync(inventoryPath, "utf8"));
  const inventory = /** @type {{ items: { id: string }[] }} */ (json);
  const ids = new Set(inventory.items.map((item) => item.id));

  /** @type {Map<string, number>} */
  const covered = new Map();
  /** @type {Finding[]} */
  const unknown = [];
  /** @type {string[]} */
  const missingType = [];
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

    if (!frontMatter.type) {
      missingType.push(page);
      continue;
    }
    pages++;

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
      } else {
        covered.set(id, (covered.get(id) ?? 0) + 1);
      }
      seen.add(id);
    }
  }

  return {
    uncovered: [...ids].filter((id) => !covered.has(id)),
    unknown,
    missingType,
    duplicated: [...covered].filter(([, count]) => count > 1).map(([id]) => id),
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
      `  covered by more than one page: ${String(result.duplicated.length)}`,
      `  ${values.strict ? "pages without a type" : "legacy (no type)"}: ${String(result.missingType.length)}`,
    ].join("\n"),
  );

  for (const { page, id, reason } of result.unknown) {
    const value = typeof id === "string" ? id : JSON.stringify(id);
    console.log(`${page}: ${value} (${reason})`);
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
    result.missingType.length
  ) {
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
