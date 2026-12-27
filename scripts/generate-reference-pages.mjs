// Writes the reference pages from the data in `data/2.3/`:
// node scripts/generate-reference-pages.mjs [--check]
//
// On each page, the list of items is between two markers. Only that part is
// ever rewritten, so the text around it can be edited by hand. A page that's
// still a stub also gets an opening paragraph and a list of related pages.
// `--check` changes nothing, and fails when a page is out of date.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { Context, relativeLink } from "./reference-pages/context.mjs";
import {
  childPages,
  intro,
  pageKind,
  related,
} from "./reference-pages/intros.mjs";
import { renderNestedTags, RENDERERS } from "./reference-pages/kinds.mjs";
import { link, list, stringify } from "./reference-pages/markdown.mjs";
import {
  isStub,
  renderStub,
  sidebarPositions,
  STUB_BODY,
} from "./scaffold-pages.mjs";

/**
 * @typedef {import("./reference-pages/context.mjs").Data} Data
 * @typedef {import("./reference-pages/context.mjs").Page} Page
 */

const START = "<!-- generated:start -->";
const END = "<!-- generated:end -->";

/** @param {Page} page */
const isGenerated = (page) => page.batch.startsWith("reference-");

/**
 * @param {Page} page
 * @param {Context} context
 * @returns {import("./reference-pages/markdown.mjs").Block[]}
 */
function render(page, context) {
  const kind = pageKind(page);
  if (kind !== undefined) {
    return RENDERERS[kind](page, context);
  }
  const children = childPages(page, context);
  if (!children.length) {
    throw new Error(`${page.path} leads to no pages`);
  }
  // The names of option and permission groups say it all
  const described = !/\/reference\/(?:options|permissions)\/index\.md$/u.test(
    page.path,
  );
  return [
    list(
      children.map((child) => [
        link(relativeLink(page.path, child.path), child.title),
        ...(described
          ? [
              {
                type: /** @type {const} */ ("text"),
                value: `: ${child.description}`,
              },
            ]
          : []),
      ]),
    ),
    ...(page.path === "docs/manual/reference/templates/tags/index.md"
      ? renderNestedTags(context)
      : []),
  ];
}

/**
 * @param {Page} page
 * @param {Context} context
 * @returns {string} The generated part of a page, with its markers.
 */
export function renderBlock(page, context) {
  return [
    START,
    "<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->",
    // XenForo's own wording is shown as it is
    "<!-- lint disable prose maximum-heading-length -->",
    stringify(render(page, context)).trimEnd(),
    "<!-- lint enable prose maximum-heading-length -->",
    END,
  ].join("\n\n");
}

/**
 * @param {Page} page
 * @param {Context} context
 * @param {number} position In the sidebar.
 * @returns {string} The first version of a page.
 */
export function renderPage(page, context, position) {
  // The template's order: `verified` follows `replaces`
  const frontMatter = renderStub(page, position)
    .replace(STUB_BODY, "")
    .replace(/^(replaces:.*\n(?: {2}- .*\n)*)/mu, '$1verified: ""\n');
  return `${frontMatter}${intro(page, context)}\n\n${renderBlock(page, context)}\n\n${related(page, context)}`;
}

/**
 * @param {string} content
 * @param {string} block
 * @returns {string | null} The page with its generated part replaced, or
 *   `null` when it doesn't have exactly one.
 */
export function replaceBlock(content, block) {
  const start = content.indexOf(START);
  const end = content.indexOf(END);
  if (
    start === -1 ||
    end < start ||
    content.lastIndexOf(START) !== start ||
    content.lastIndexOf(END) !== end
  ) {
    return null;
  }
  return content.slice(0, start) + block + content.slice(end + END.length);
}

/**
 * @typedef {object} Result
 * @property {Map<string, string>} changes The new content of each page that's
 *   out of date, by path.
 * @property {string[]} errors The pages that can't be generated.
 */

/**
 * @param {Data} data
 * @param {(path: string) => string | undefined} read
 * @returns {Result}
 */
export function generate(data, read) {
  const context = new Context(data);
  const positions = sidebarPositions(data.pages);
  /** @type {Map<string, string>} */
  const changes = new Map();
  /** @type {string[]} */
  const errors = [];

  for (const page of data.pages.filter(isGenerated)) {
    const content = read(page.path)?.replaceAll("\r\n", "\n");
    if (content === undefined || isStub(content)) {
      changes.set(
        page.path,
        renderPage(page, context, positions.get(page.path) ?? 0),
      );
      continue;
    }
    const updated = replaceBlock(content, renderBlock(page, context));
    if (updated === null) {
      errors.push(
        `${page.path} needs one ${START} and one ${END} after it, around its generated list`,
      );
    } else if (updated !== content) {
      changes.set(page.path, updated);
    }
  }

  return { changes, errors };
}

/**
 * @param {string} root
 * @returns {Data}
 */
export function loadData(root) {
  /**
   * @param {string} file
   * @returns {unknown}
   */
  const json = (file) =>
    JSON.parse(readFileSync(path.join(root, file), "utf8"));
  const { pages } = /** @type {{ pages: Page[] }} */ (
    json("data/page-plan.json")
  );
  const inventory = /** @type {{ items: Data["inventory"] }} */ (
    json("data/inventory/2.3.json")
  );
  const { version } = /** @type {{ version: string }} */ (
    json("data/2.3/source.json")
  );
  const references = readdirSync(path.join(root, "data/2.3"))
    .filter((file) => file.endsWith(".json") && file !== "source.json")
    .map(
      (file) =>
        /** @type {import("./reference-pages/context.mjs").Reference} */ (
          json(`data/2.3/${file}`)
        ),
    );
  return { pages, inventory: inventory.items, references, version };
}

/** @param {string[]} args */
function main(args) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const { values } = parseArgs({
    args,
    options: { check: { type: "boolean", default: false } },
  });

  const { changes, errors } = generate(loadData(root), (file) => {
    const absolute = path.join(root, file);
    return existsSync(absolute) ? readFileSync(absolute, "utf8") : undefined;
  });

  for (const error of errors) {
    console.error(error);
  }
  if (values.check) {
    for (const file of changes.keys()) {
      console.error(`${file} is out of date`);
    }
    if (changes.size) {
      console.error("Run `pnpm generate:reference-pages` to update them");
    }
  } else {
    for (const [file, content] of changes) {
      writeFileSync(path.join(root, file), content);
    }
    console.log(`Reference pages written: ${String(changes.size)}`);
  }
  if (errors.length || (values.check && changes.size)) {
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
