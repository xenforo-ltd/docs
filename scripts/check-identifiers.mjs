// Checks the admin control panel paths and the identifiers on the written
// pages against the reference data:
// node scripts/check-identifiers.mjs [--strict] [--docs <dir>] [--data <dir>]
// By default it prints what it finds and passes. With --strict, any finding
// fails. It only checks text that can't be anything else, so a finding is
// either an error on the page or an entry missing from the allow lists below.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { remark } from "remark";
import { visit } from "unist-util-visit";

import mdConfig from "../.remarkrc.mjs";
import mdxConfig from "../.remarkrc.mdx.mjs";
import { listPages } from "./check-coverage.mjs";
import { plainText } from "./remark-lint-prose.mjs";
import { isStub } from "./scaffold-pages.mjs";

/**
 * @typedef {object} Known What the reference data has, as readers see it.
 * @property {Set<string>} paths Control panel paths: `Setup > Options`.
 * @property {Set<string>} options
 * @property {Set<string>} permissions As `group.permission`.
 * @property {Set<string>} events
 * @property {Set<string>} config Top-level keys of `$config`.
 * @property {Set<string>} commands
 * @property {Set<string>} tags With the `xf:` prefix.
 * @property {Set<string>} functions
 * @property {Set<string>} filters
 */

/**
 * @typedef {object} Finding
 * @property {number} line
 * @property {string} value The text at fault.
 * @property {string} reason
 */

/** Paths that aren't in the data, and why each one is right. */
const ALLOWED_PATHS = new Map([
  [
    "Setup > XenForo Cloud > Backups",
    "Only XenForo Cloud boards have it. The data is from the XenForo source.",
  ],
  [
    "Setup > XenForo Cloud > File manager",
    "Only XenForo Cloud boards have it. The data is from the XenForo source.",
  ],
]);

/**
 * Menus of the public navigation with a name no control panel menu has. The
 * data doesn't have the public navigation, so their paths aren't checked.
 */
const PUBLIC_MENUS = new Set(["Members", "What's new"]);

/**
 * Menus inside a control panel page, such as the **Actions** button of an
 * open member account. The data has only the navigation, so their paths aren't
 * checked.
 */
const PAGE_MENUS = new Set(["Actions"]);

/** The `>` between the items of a path, not the end of a `<placeholder>`. */
const SEPARATOR = /(?<!<[^<>]*)>/u;

const SCRIPT_EVENT = "A JavaScript event. The data doesn't have those.";

/** Names that aren't in the data, and why each one is right. */
const ALLOWED_NAMES = new Map([
  [
    "xf:comment",
    "The template compiler removes it before it reads tags, so it isn't one.",
  ],
  ["xf:data_options", "A key in the Redis cache, not a command."],
  ["xf-click:after-click", SCRIPT_EVENT],
  ["xf:action-start", SCRIPT_EVENT],
  ["xf:action-stop", SCRIPT_EVENT],
  ["xf:ai-agents", "A marker in the AGENTS.md that XenForo writes."],
  ["xf:ai-agents:end", "A marker in the AGENTS.md that XenForo writes."],
  ["xf:ai-agents:start", "A marker in the AGENTS.md that XenForo writes."],
  ["xf:layout", SCRIPT_EVENT],
  ["xf:page-load-complete", SCRIPT_EVENT],
  ["xf:page-load-start", SCRIPT_EVENT],
  ["xf:reinit", SCRIPT_EVENT],
  ["xf:variation-change", SCRIPT_EVENT],
]);

/** The block languages in which `xf:name` is a command. */
const SHELL = new Set(["bash", "sh", "text"]);

/**
 * @param {string} dataDir The folder that holds `2.3/` and `inventory/`.
 * @returns {Known}
 */
export function loadKnown(dataDir) {
  /**
   * @param {string} file
   * @returns {unknown}
   */
  const json = (file) =>
    JSON.parse(readFileSync(path.join(dataDir, file), "utf8"));
  /** @param {string} file */
  const ids = (file) => {
    const { items } = /** @type {{ items: { nativeId: string }[] }} */ (
      json(`2.3/${file}.json`)
    );
    return new Set(items.map(({ nativeId }) => nativeId));
  };

  const navigation = /** @type {{ items: { path: string[] }[] }} */ (
    json("2.3/acp-navigation.json")
  );
  const { groupTitles } =
    /** @type {{ groupTitles: Record<string, string> }} */ (
      json("2.3/options.json")
    );
  const { nestedTags } = /** @type {{ nestedTags: { name: string }[] }} */ (
    json("2.3/template-tags.json")
  );
  const inventory =
    /** @type {{ items: { kind: string, title: string }[] }} */ (
      json("inventory/2.3.json")
    );

  return {
    paths: new Set([
      ...navigation.items.map((item) => item.path.join(" > ")),
      ...Object.values(groupTitles).map(
        (title) => `Setup > Options > ${title}`,
      ),
    ]),
    options: ids("options"),
    permissions: ids("permissions"),
    events: ids("code-events"),
    // The titles start with the setting: `cache.enabled`: turn on caching
    config: new Set(
      inventory.items
        .filter(({ kind }) => kind === "config")
        .flatMap(
          ({ title }) => /`([^`]+)`/u.exec(title)?.[1].split(" and ") ?? [],
        )
        .map((setting) => setting.replace(/[.[].*$/u, "")),
    ),
    commands: ids("cli"),
    tags: new Set([
      ...[...ids("template-tags")].map((tag) => `xf:${tag}`),
      ...nestedTags.map(({ name }) => name),
    ]),
    functions: ids("template-functions"),
    filters: ids("template-filters"),
  };
}

/**
 * The known name that differs from a wrong one only in its capitals.
 *
 * @param {string} name
 * @param {Iterable<string>} names
 * @returns {string | undefined}
 */
function sameLetters(name, names) {
  const lower = name.toLowerCase();
  return [...names].find((known) => known.toLowerCase() === lower);
}

/**
 * Checks a bold run that may be a path.
 *
 * @param {string} text
 * @param {Known} known
 * @param {boolean} forDevelopers Whether the page is in the developer docs.
 * @returns {string | null} What's wrong with it, if anything.
 */
function checkPath(text, known, forDevelopers) {
  const items = text
    .split(SEPARATOR)
    .map((item) => item.trim().replace(/\s+/gu, " "));
  const joined = items.join(" > ");
  if (
    items.length === 1 ||
    known.paths.has(joined) ||
    PUBLIC_MENUS.has(items[0] ?? "") ||
    PAGE_MENUS.has(items[0] ?? "") ||
    ALLOWED_PATHS.has(joined) ||
    // A comparison, such as "posts > 5"
    items.some((item) => /^\d/u.test(item))
  ) {
    return null;
  }

  const last = items[items.length - 1] ?? "";
  // A menu entry or option group that a developer example adds
  if (
    forDevelopers &&
    /^(?:demo|example)\b/iu.test(last) &&
    known.paths.has(items.slice(0, -1).join(" > "))
  ) {
    return null;
  }

  const wrong = items.findIndex(
    (_, index) => !known.paths.has(items.slice(0, index + 1).join(" > ")),
  );
  const parent = items.slice(0, wrong).join(" > ");
  const reason = parent
    ? `no "${items[wrong] ?? ""}" under ${parent}`
    : `no "${items[wrong] ?? ""}" menu`;
  const suggestions = [...known.paths].filter(
    (entry) => entry.split(" > ").pop()?.toLowerCase() === last.toLowerCase(),
  );
  return suggestions.length
    ? `${reason}; the data has ${suggestions.join(" and ")}`
    : reason;
}

/**
 * Each identifier in some code whose form says what kind it is.
 *
 * @param {string} code
 * @param {string | null} language The block's language, or `null` for a span.
 * @returns {{ kind: string, name: string, index: number }[]}
 */
function identifiers(code, language) {
  /** @type {{ kind: string, name: string, index: number }[]} */
  const found = [];
  /**
   * @param {string} kind
   * @param {RegExp} pattern Its groups, joined with dots, are the name.
   * @param {string} [text]
   * @param {number} [offset] Where the text is in the code.
   * @param {string} [prefix]
   */
  const find = (kind, pattern, text = code, offset = 0, prefix = "") => {
    for (const match of text.matchAll(pattern)) {
      found.push({
        kind,
        name: prefix + match.slice(1).join("."),
        index: offset + match.index,
      });
    }
  };

  find("option", /\bxf\.options\.(\w+)/gu);
  // Not a call to a method of the options themselves
  find("option", /\boptions\(\)->(\w+)\b(?!\()/gu);

  find("permission", /\bhasPermission\(\s*['"](\w+)['"],\s*['"](\w+)['"]/gu);
  // Node permissions are in the `forum` group, except `view`, which stands for
  // `general.viewNode`
  for (const pattern of [
    /\bhasNodePermission\([^,()]+,\s*['"](?!view['"])(\w+)['"]/gu,
    /\bhasContentPermission\(\s*['"]node['"],[^,()]+,\s*['"](?!view['"])(\w+)['"]/gu,
  ]) {
    find("permission", pattern, code, 0, "forum.");
  }

  find("event", /(?:\bXF::|\bapp(?:\(\))?->)fire\(\s*['"](\w+)['"]/gu);
  if (code.includes("callback_class")) {
    find("event", /\bevent_id"?\s*[=:]\s*"(\w+)"/gu);
  }

  // A setting in `config.php` starts its line. An indented `$config` in a
  // block is more likely a variable in a class.
  find(
    "config",
    language === null
      ? /\$config\[['"](\w+)['"]\]/gu
      : /^\$config\[['"](\w+)['"]\]/gmu,
  );
  find("config", /(?:\bXF::|\bapp(?:\(\))?->)config\(\s*['"](\w+)['"]/gu);

  // A name that ends in a placeholder, such as `xf-rebuild:<name>`, isn't one
  find("command", /\bcmd\.php\s+([a-z][\w-]*:[\w:-]+)(?![\w:*<{…-])/gu);
  if (language === null || SHELL.has(language)) {
    find(
      "command or tag",
      /(?<![\w<$/:.-]|cmd\.php\s+)(xf(?:-[a-z]+)?:[a-z][\w:-]*)(?![\w:*<{…-])/gu,
    );
  }

  find("tag", /<\/?(xf:[a-z]\w*)(?![\w:<{…-])/gu);
  // Template expressions: `{{ … }}`, `{$…}` and the attributes that hold one.
  // `${{ … }}` is a GitHub Actions expression.
  for (const { 0: expression, index } of code.matchAll(
    /(?<!\$)\{\{.*?\}\}|\{\$[^{}]*\}|(?<=<xf:[^>]*\s(?:is|loop)=")[^"]*/gsu,
  )) {
    // Without its strings, which can have anything in them
    const bare = expression.replaceAll(/'[^']*'|"[^"]*"/gu, (string) =>
      "'".repeat(string.length),
    );
    // `$price|currency()` is a filter, but `$a || count()` has a function
    find(
      "function",
      /(?<![\w.$:>\\]|[^|]\|\s*)([a-z][a-z\d_]*)\(/gu,
      bare,
      index,
    );
    find("filter", /(?<!\|)\|\s*([a-z][a-z\d_]*)/gu, bare, index);
  }

  return found;
}

/**
 * An identifier that the words around its code span name, such as
 * "**Option ID:** `boardTitle`".
 *
 * @param {string} code
 * @param {string} before The text before the span, in its paragraph.
 * @param {string} after
 * @returns {{ kind: string, name: string, index: number }[]}
 */
function labeled(code, before, after) {
  const label = /\b(option|permission|event) ID:\s*$/iu.exec(before)?.[1];
  const kind =
    label?.toLowerCase() ??
    (/\bcode event $/iu.test(before) || /^ code event\b/iu.test(after)
      ? "event"
      : undefined);
  const form = kind === "permission" ? /^\w+\.\w+$/u : /^\w+$/u;
  return kind && form.test(code) ? [{ kind, name: code, index: 0 }] : [];
}

/**
 * @param {string} page The path of the page, relative to the docs directory.
 * @param {string} content
 * @param {Known} known
 * @returns {Finding[]}
 */
export function checkPage(page, content, known) {
  const forDevelopers = page.startsWith("devs/");
  // Their `$config` is in the old forum software's own `config.php`
  const forOldForum = page.startsWith(
    "manual/official-add-ons/importers/sources/",
  );
  // Blank the generated blocks, so that the lines after them keep their number
  const written = content.replaceAll(
    /<!-- generated:start -->.*?<!-- generated:end -->/gsu,
    (block) => block.replaceAll(/[^\n]/gu, ""),
  );
  const tree = remark()
    .use(page.endsWith(".mdx") ? mdxConfig : mdConfig)
    .parse(written);

  /** @type {Record<string, { names: Set<string>, noun: string }>} */
  const kinds = {
    option: { names: known.options, noun: "an option" },
    permission: { names: known.permissions, noun: "a permission" },
    event: { names: known.events, noun: "a code event" },
    config: { names: known.config, noun: "a config.php setting" },
    command: { names: known.commands, noun: "a command" },
    // `xf:title` is a tag and `xf:upgrade` is a command
    "command or tag": {
      names: new Set([...known.commands, ...known.tags]),
      noun: "a command or template tag",
    },
    tag: { names: known.tags, noun: "a template tag" },
    function: { names: known.functions, noun: "a template function" },
    filter: { names: known.filters, noun: "a template filter" },
  };

  /** @type {Finding[]} */
  const findings = [];
  visit(tree, (node, position, parent) => {
    const start = node.position?.start.line ?? 1;

    if (node.type === "strong") {
      const text = plainText(node);
      const reason = checkPath(text, known, forDevelopers);
      if (reason) {
        findings.push({ line: start, value: text, reason });
      }
      return;
    }

    if (node.type !== "inlineCode" && node.type !== "code") {
      return;
    }
    const names = identifiers(
      node.value,
      node.type === "code" ? (node.lang ?? "") : null,
    );
    if (node.type === "inlineCode" && parent && position !== undefined) {
      const text = (/** @type {import("mdast").Nodes[]} */ nodes) =>
        nodes.map(plainText).join("");
      names.push(
        ...labeled(
          node.value,
          text(parent.children.slice(0, position)),
          text(parent.children.slice(position + 1)),
        ),
      );
    }

    for (const { kind, name, index } of names) {
      const { names: valid, noun } = kinds[kind];
      if (
        valid.has(name) ||
        ALLOWED_NAMES.has(name) ||
        (forOldForum && kind === "config") ||
        // The examples in the developer docs define ids of their own
        (forDevelopers && /(?:^|[.:-])demo/iu.test(name))
      ) {
        continue;
      }
      const similar = sameLetters(name, valid);
      // The code of a block starts on the line after its fence
      const lines = node.value.slice(0, index).split("\n").length;
      findings.push({
        line: node.type === "code" ? start + lines : start,
        value: name,
        reason: `not ${noun}${similar ? `; the data has ${similar}` : ""}`,
      });
    }
  });
  return findings;
}

/**
 * Checks every page that has been written.
 *
 * @param {{ docsDir: string, dataDir: string }} paths
 * @returns {{ pages: number, findings: ({ page: string } & Finding)[] }}
 */
export function checkIdentifiers({ docsDir, dataDir }) {
  const known = loadKnown(dataDir);
  /** @type {({ page: string } & Finding)[]} */
  const findings = [];
  let pages = 0;

  for (const page of listPages(docsDir)) {
    const content = readFileSync(path.join(docsDir, page), "utf8");
    if (isStub(content)) {
      continue;
    }
    pages++;
    for (const finding of checkPage(page, content, known)) {
      findings.push({ page, ...finding });
    }
  }

  return { pages, findings };
}

/** @param {string[]} args */
function main(args) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const { values } = parseArgs({
    args,
    options: {
      strict: { type: "boolean", default: false },
      docs: { type: "string", default: path.join(root, "docs") },
      data: { type: "string", default: path.join(root, "data") },
    },
  });
  const { pages, findings } = checkIdentifiers({
    docsDir: values.docs,
    dataDir: values.data,
  });

  console.log(
    `Interface paths and identifiers on ${String(pages)} written pages: ${String(findings.length)} not in the data`,
  );
  for (const { page, line, value, reason } of findings) {
    console.log(`${page}:${String(line)}: ${value} (${reason})`);
  }

  if (values.strict && findings.length) {
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
