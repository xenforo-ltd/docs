// Builds the Markdown of the generated reference pages as syntax trees, so
// every pipe, angle bracket and underscore is escaped by the same serializer
// `pnpm fix:remark` uses.
import { remark } from "remark";
import remarkDirective from "remark-directive";
import remarkGfm from "remark-gfm";

import remarkFixAsWritten from "../remark-fix-as-written.mjs";
import remarkConfig from "../../.remarkrc.mjs";

/**
 * @typedef {import("mdast").RootContent} Block
 * @typedef {import("mdast").PhrasingContent} Phrasing
 * @typedef {string | Phrasing | (string | Phrasing)[]} Inline Strings are plain text.
 */

/**
 * @param {Inline} content
 * @returns {Phrasing[]}
 */
export function inline(content) {
  return (Array.isArray(content) ? content : [content])
    .filter((node) => node !== "")
    .map((node) =>
      typeof node === "string" ? { type: "text", value: node } : node,
    );
}

/**
 * @param {string} value
 * @returns {Phrasing}
 */
export const code = (value) => ({ type: "inlineCode", value });

/**
 * @param {Inline} content
 * @returns {Phrasing}
 */
export const strong = (content) => ({
  type: "strong",
  children: inline(content),
});

/**
 * @param {string} url
 * @param {Inline} content
 * @returns {Phrasing}
 */
export const link = (url, content) => ({
  type: "link",
  url,
  // Links can't contain links, and nothing here builds one that does
  children: /** @type {import("mdast").Link["children"]} */ (inline(content)),
});

/**
 * @param {Inline} content
 * @returns {Block}
 */
export const paragraph = (content) => ({
  type: "paragraph",
  children: inline(content),
});

/**
 * @param {2 | 3} depth
 * @param {Inline} content
 * @param {string} [id] The anchor, when the text's own wouldn't do.
 * @returns {Block}
 */
export const heading = (depth, content, id) => ({
  type: "heading",
  depth,
  children: [
    ...inline(content),
    ...inline(id === undefined ? "" : ` {#${id}}`),
  ],
});

/**
 * @param {Inline[]} items
 * @returns {Block}
 */
export const list = (items) => ({
  type: "list",
  ordered: false,
  spread: false,
  children: items.map((item) => ({
    type: "listItem",
    spread: false,
    children: [{ type: "paragraph", children: inline(item) }],
  })),
});

/**
 * @param {string[]} head
 * @param {Inline[][]} rows
 * @returns {Block}
 */
export const table = (head, rows) => ({
  type: "table",
  children: [head, ...rows].map((cells) => ({
    type: "tableRow",
    children: cells.map((cell) => ({
      type: "tableCell",
      children: inline(cell),
    })),
  })),
});

/**
 * @param {string} lang
 * @param {string} value
 * @returns {Block}
 */
export const fence = (lang, value) => ({ type: "code", lang, value });

/**
 * The parts, with a separator between each two.
 *
 * @param {Inline[]} parts
 * @param {string} separator
 * @returns {Phrasing[]}
 */
export function join(parts, separator) {
  return parts.flatMap((part, index) =>
    index ? [...inline(separator), ...inline(part)] : inline(part),
  );
}

const processor = remark()
  .use(remarkGfm, { tablePipeAlign: false })
  .use(remarkDirective)
  .use(remarkFixAsWritten)
  .use({ settings: remarkConfig.settings })
  .freeze();

/**
 * @param {Block[]} children
 * @returns {string} Markdown that ends with a newline.
 */
export const stringify = (children) =>
  processor.stringify({ type: "root", children });

// Parts of XenForo's own text that are code but aren't marked up as code
const CODE = new RegExp(
  [
    String.raw`:[a-z_]+<[^>]*>/?`, // Route formats
    String.raw`https?://[^\s"'<>)]*[\w/]`,
    String.raw`[\w.+=-]+@[\w-]+(?:\.[\w-]+)+`, // Email addresses
    String.raw`\{\$?\w[\w.]*\}`,
    String.raw`\$\w+(?:\['[^'\]]*'\])*`,
    String.raw`\bindex\.php\?`,
    String.raw`\b[A-Z]\w*(?:/\w+)?:[a-z]+(?:_[a-z]+)+\b`, // Add-on templates
    String.raw`\b(?:admin|email|public):\w+(?::\w+)*\b`, // Template names
    String.raw`\b[a-z]+(?:_[a-z]+)+\.[a-z]+(?:_[a-z]+)*\b`, // Phrase names
    String.raw`\\?\b[A-Z]\w*(?:\\\w+)+(?:::\w+(?:\(\))?)?`, // Classes
    String.raw`\b[A-Z]\w+(?:/\w+)?:[A-Z]\w+(?:\\\w+)*`, // Short class names
    String.raw`(?<![\w-])--[a-z][\w-]* '[^']*'(?: --[a-z][\w-]* '[^']*')*`, // Options with quoted values
    String.raw`(?<![\w-])--[a-z][\w-]*(?:=[\w-]+)?`, // Command line options
    String.raw`(?<![\w./])\.[a-z][\w-]*(?:[./][\w-]+)+`, // Dot files and folders
    String.raw`(?<![\w./-])/?(?:[\w-]+/)*[\w-]*\.(?:php|jsonl?|xml|txt|html|htaccess)\b`,
    String.raw`(?<!\w)_?[A-Za-z0-9]+(?:_[A-Za-z0-9]+)+\b`,
    String.raw`(?<!\w)_[a-z]+\b`, // Folders such as _output
    String.raw`\[/?[A-Z]+(?:=[^\]]*)?\]`, // BB codes
  ].join("|"),
  "gu",
);

/**
 * @param {string} value Plain text from XenForo.
 * @returns {Phrasing[]} The text, with the code in it in code spans.
 */
export function fromText(value) {
  /** @type {Phrasing[]} */
  const nodes = [];
  let end = 0;
  for (const match of value.matchAll(CODE)) {
    const after = match.index + match[0].length;
    // Quotes around code say the same as the code span
    const quoted = value[match.index - 1] === "'" && value[after] === "'";
    nodes.push(
      ...inline(value.slice(end, match.index - (quoted ? 1 : 0))),
      code(match[0]),
    );
    end = after + (quoted ? 1 : 0);
  }
  return [...nodes, ...inline(value.slice(end))];
}

/** @type {Record<string, string>} */
const ENTITIES = {
  "&amp;": "&",
  "&gt;": ">",
  "&lt;": "<",
  "&nbsp;": " ",
  "&quot;": '"',
  "&#039;": "'",
  "&#39;": "'",
};

/** @param {string} value */
const decode = (value) =>
  value.replaceAll(
    /&(?:amp|gt|lt|nbsp|quot|#0?39);/gu,
    (entity) => ENTITIES[entity],
  );

/**
 * @typedef {(href: string, content: Phrasing[], before: string) => Phrasing[]} ResolveLink
 *   `before` is the text in front of the link.
 */

/**
 * Turns the HTML of a phrase into Markdown nodes. Fails on a tag it doesn't
 * know, so that no part of a description disappears unnoticed.
 *
 * @param {string} html
 * @param {ResolveLink} resolveLink
 * @returns {Block[]}
 */
export function fromHtml(html, resolveLink) {
  /** @type {Block[]} */
  const blocks = [];
  /** @type {{ tag: string, href: string, children: Phrasing[] }[]} */
  let open = [{ tag: "", href: "", children: [] }];
  /** @type {{ tag: string, value: string } | null} */
  let verbatim = null;

  const flush = () => {
    if (open.length > 1) {
      throw new Error(`<${open.at(-1)?.tag ?? ""}> isn't closed in: ${html}`);
    }
    const children = trim(open[0].children);
    if (children.length) {
      blocks.push(paragraph(children));
    }
    open = [{ tag: "", href: "", children: [] }];
  };

  for (const [token, slash, name = "", attributes = ""] of html.matchAll(
    /<(\/?)([a-z][a-z0-9]*)\b([^>]*)>|[^<]+|</giu,
  )) {
    const tag = name.toLowerCase();
    const current = open[open.length - 1];

    if (verbatim) {
      if (tag !== verbatim.tag) {
        // Emphasis inside code is only for looks
        verbatim.value += tag ? "" : decode(token);
      } else if (tag === "code") {
        current.children.push(code(verbatim.value.trim()));
        verbatim = null;
      } else {
        blocks.push(fence("php", verbatim.value.trim()));
        verbatim = null;
      }
    } else if (!tag) {
      current.children.push(
        ...fromText(decode(token).replaceAll(/\s+/gu, " ")),
      );
    } else if (tag === "p" || tag === "br") {
      flush();
    } else if (tag === "pre") {
      flush();
      verbatim = { tag, value: "" };
    } else if (tag === "code") {
      verbatim = { tag, value: "" };
    } else if (!["a", "b", "strong", "i", "em"].includes(tag)) {
      throw new Error(`Unknown tag ${token} in: ${html}`);
    } else if (!slash) {
      const href = /href="([^"]*)"/u.exec(attributes)?.[1] ?? "";
      open.push({ tag, href: decode(href), children: [] });
    } else {
      open.pop();
      if (current.tag !== tag) {
        throw new Error(`${token} closes nothing in: ${html}`);
      }
      const before = open.map((element) => plain(element.children)).join("");
      open[open.length - 1].children.push(
        ...close(current, resolveLink, before),
      );
    }
  }
  if (verbatim) {
    throw new Error(`<${verbatim.tag}> isn't closed in: ${html}`);
  }
  flush();

  return blocks;
}

/**
 * @param {{ tag: string, href: string, children: Phrasing[] }} element
 * @param {ResolveLink} resolveLink
 * @param {string} before
 * @returns {Phrasing[]}
 */
function close({ tag, href, children }, resolveLink, before) {
  if (tag === "a") {
    return resolveLink(href, children, before);
  }
  // Code needs no emphasis as well
  if (children.every((child) => child.type === "inlineCode")) {
    return children;
  }
  return tag === "b" || tag === "strong"
    ? [{ type: "strong", children }]
    : [{ type: "emphasis", children }];
}

/**
 * @param {Phrasing[]} nodes
 * @returns {Phrasing[]} Without the space at either end.
 */
function trim(nodes) {
  const result = [...nodes];
  const first = result.at(0);
  if (first?.type === "text") {
    result[0] = { ...first, value: first.value.trimStart() };
  }
  const last = result.at(-1);
  if (last?.type === "text") {
    result[result.length - 1] = { ...last, value: last.value.trimEnd() };
  }
  return result.filter((node) => node.type !== "text" || node.value !== "");
}

/**
 * @param {Phrasing[]} nodes
 * @returns {string} The text a reader sees.
 */
export const plain = (nodes) =>
  nodes
    .map((node) =>
      "children" in node
        ? plain(node.children)
        : "value" in node
          ? node.value
          : "",
    )
    .join("");
