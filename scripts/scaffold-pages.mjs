// Writes a stub for every page in data/page-plan.json, and a _category_.json
// for every folder: node scripts/scaffold-pages.mjs [--plan <file>]
// A page that has been written (its body is no longer the stub) is never
// changed. Stubs and _category_.json files the plan no longer names are
// removed; any other page the plan doesn't name is reported and kept.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { stringify } from "yaml";

import { SLUGS } from "./plan-reference-pages.mjs";

/**
 * @typedef {object} PlannedPage
 * @property {string} path Such as `docs/manual/running/index.md`.
 * @property {string} title
 * @property {string} description
 * @property {string} type
 * @property {string[]} covers
 * @property {string[]} replaces
 * @property {string} [sidebarLabel] A shorter title for the sidebar.
 */

/** The body of a page that isn't written yet. */
export const STUB_BODY = ":::info[Being written]\n:::\n";

/** The areas the scaffold manages, under `docs/`. */
const AREAS = ["manual", "devs"];

/**
 * The sidebar position of every page and folder: its place among the pages
 * and folders of its parent folder, in plan order, from 1.
 *
 * @param {{ path: string }[]} pages In plan order, landing pages first.
 * @returns {Map<string, number>} Position by page path or folder path.
 */
export function sidebarPositions(pages) {
  /** @type {Map<string, number>} Children so far, by folder. */
  const counts = new Map();
  /** @type {Map<string, number>} */
  const positions = new Map();

  /** @param {string} entry */
  const place = (entry) => {
    if (positions.has(entry)) {
      return;
    }
    const parent = path.posix.dirname(entry);
    const position = (counts.get(parent) ?? 0) + 1;
    counts.set(parent, position);
    positions.set(entry, position);
  };

  for (const page of pages) {
    const parts = page.path.split("/");
    // The folders down to the page, below `docs/<area>`
    for (let depth = 3; depth < parts.length; depth++) {
      place(parts.slice(0, depth).join("/"));
    }
    place(page.path);
  }

  return positions;
}

/**
 * The `_category_.json` of every folder below the area roots, labeled with
 * the title of its landing page.
 *
 * @param {PlannedPage[]} pages
 * @returns {Map<string, { label: string, position: number }>} By folder path.
 */
export function categories(pages) {
  const positions = sidebarPositions(pages);
  const titles = new Map(pages.map((page) => [page.path, page.title]));
  /** @type {Map<string, { label: string, position: number }>} */
  const result = new Map();

  for (const [entry, position] of positions) {
    if (entry.endsWith(".md")) {
      continue;
    }
    const label = titles.get(`${entry}/index.md`);
    if (!label) {
      throw new Error(`${entry} has no index.md`);
    }
    result.set(entry, { label, position });
  }

  return result;
}

/**
 * @param {PlannedPage} page
 * @param {number} position
 * @returns {string}
 */
export function renderStub(page, position) {
  /** @type {Record<string, unknown>} */
  const frontMatter = {
    title: page.title,
    description: page.description,
    type: page.type,
    covers: page.covers,
    replaces: page.replaces,
  };
  const slug = Object.hasOwn(SLUGS, page.path) ? SLUGS[page.path] : undefined;
  if (slug) {
    frontMatter.slug = slug;
  }
  if (page.sidebarLabel) {
    frontMatter.sidebar_label = page.sidebarLabel;
  }
  frontMatter.sidebar_position = position;

  return `---\n${stringify(frontMatter, { lineWidth: 0 })}---\n\n${STUB_BODY}`;
}

/**
 * Whether a page's body is still the stub.
 *
 * @param {string} content
 * @returns {boolean}
 */
export function isStub(content) {
  const body = content.replace(
    /^---\r?\n(?:.*\r?\n)*?---[ \t]*(?:\r?\n|$)/,
    "",
  );
  return body.trim() === STUB_BODY.trim();
}

/**
 * @param {string} dir
 * @returns {string[]} Files below `dir`, relative to it, with `/` separators.
 */
function listFiles(dir) {
  if (!existsSync(dir)) {
    return [];
  }
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path
        .relative(dir, path.join(entry.parentPath, entry.name))
        .split(path.sep)
        .join("/"),
    );
}

/**
 * Removes the empty folders below `dir`, deepest first.
 *
 * @param {string} dir
 */
function removeEmptyFolders(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const child = path.join(dir, entry.name);
      removeEmptyFolders(child);
      if (!readdirSync(child).length) {
        rmdirSync(child);
      }
    }
  }
}

/**
 * Writes the stubs and categories for a plan.
 *
 * @param {object} input
 * @param {PlannedPage[]} input.pages
 * @param {string} input.root The directory `docs/` is in.
 * @returns {{ written: number, kept: string[], removed: string[], unplanned: string[] }}
 */
export function scaffold({ pages, root }) {
  const positions = sidebarPositions(pages);
  const planned = new Set(pages.map((page) => page.path));
  const folders = categories(pages);
  let written = 0;
  /** @type {string[]} */
  const kept = [];
  /** @type {string[]} */
  const removed = [];
  /** @type {string[]} */
  const unplanned = [];

  for (const page of pages) {
    const file = path.join(root, page.path);
    if (existsSync(file) && !isStub(readFileSync(file, "utf8"))) {
      kept.push(page.path);
      continue;
    }
    const content = renderStub(page, positions.get(page.path) ?? 0);
    if (!existsSync(file) || readFileSync(file, "utf8") !== content) {
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, content);
      written++;
    }
  }

  for (const [folder, category] of folders) {
    const file = path.join(root, folder, "_category_.json");
    const content = `${JSON.stringify(category, null, 2)}\n`;
    if (!existsSync(file) || readFileSync(file, "utf8") !== content) {
      writeFileSync(file, content);
      written++;
    }
  }

  for (const area of AREAS) {
    const areaDir = path.join(root, "docs", area);
    for (const name of listFiles(areaDir)) {
      const relative = `docs/${area}/${name}`;
      const file = path.join(root, relative);
      if (path.posix.basename(name) === "_category_.json") {
        if (!folders.has(path.posix.dirname(relative))) {
          rmSync(file);
          removed.push(relative);
        }
      } else if (!planned.has(relative)) {
        if (/\.mdx?$/.test(name) && isStub(readFileSync(file, "utf8"))) {
          rmSync(file);
          removed.push(relative);
        } else {
          unplanned.push(relative);
        }
      }
    }
    if (existsSync(areaDir)) {
      removeEmptyFolders(areaDir);
    }
  }

  return { written, kept, removed, unplanned };
}

/** @param {string[]} args */
function main(args) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const { values } = parseArgs({
    args,
    options: {
      plan: { type: "string", default: path.join(root, "data/page-plan.json") },
    },
  });

  /** @type {unknown} */
  const json = JSON.parse(readFileSync(values.plan, "utf8"));
  const { pages } = /** @type {{ pages: PlannedPage[] }} */ (json);
  const { written, kept, removed, unplanned } = scaffold({ pages, root });

  console.log(
    [
      `Scaffolded ${String(pages.length)} pages: ${String(written)} files written`,
      `  written pages left alone: ${String(kept.length)}`,
      `  stubs and categories removed: ${String(removed.length)}`,
      `  pages the plan doesn't name: ${String(unplanned.length)}`,
    ].join("\n"),
  );
  for (const file of unplanned) {
    console.log(`not in the plan: ${file}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
