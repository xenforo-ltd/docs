/**
 * remark-lint rule that flags filler, minimizing words, chat leftovers and
 * misspelled names in prose. The patterns live in `prose-rules.mjs`.
 *
 * It also flags a `title` over the limit in `title-limit.mjs`.
 *
 * Ported from XenForo's internal docs.
 *
 * Only prose is checked, including the `title` and `description` front matter
 * fields. Skipped: code spans, code blocks, HTML, other front matter, URLs,
 * bold text (interface labels must match the interface) and text inside
 * quotation marks (a pattern being mentioned, not used). In `.md` pages, turn
 * the rule off around a longer example with `<!-- lint disable prose -->` and
 * `<!-- lint enable prose -->`.
 */
import { lintRule } from "unified-lint-rule";
import { SKIP, visit } from "unist-util-visit";
import { location } from "vfile-location";
import { isScalar, parseDocument } from "yaml";
import { RULES } from "./prose-rules.mjs";
import { isTitleTooLong, TITLE_LIMIT } from "./title-limit.mjs";

/** Link text that says nothing about where the link goes. */
const VAGUE_LINK_TEXT = new Set([
  "click here",
  "here",
  "link",
  "more",
  "read more",
  "this",
  "this link",
  "this page",
]);

/** URLs in plain text, which aren't prose. */
const URL = /[a-z][a-z\d+.-]*:\/\/\S+/giu;

/** The front matter fields that readers see. */
const FRONT_MATTER_PROSE = ["title", "description"];

/**
 * Finds where each prose field's value is written in some front matter,
 * without its quotes or block header. The YAML is parsed, so a value may run
 * over several lines.
 * @param {string} yaml The front matter, with its `---` fences
 * @returns {[start: number, end: number][]}
 */
function proseValues(yaml) {
  // Blank the fences rather than removing them, so offsets still match
  const document = parseDocument(yaml.replaceAll(/^---/gmu, "   "));
  return FRONT_MATTER_PROSE.flatMap((field) => {
    const node = document.get(field, true);
    if (!isScalar(node) || !node.range) return [];
    let [start, end] = node.range;
    if (node.type === "QUOTE_DOUBLE" || node.type === "QUOTE_SINGLE") {
      start++;
      end--;
    } else if (node.type === "BLOCK_FOLDED" || node.type === "BLOCK_LITERAL") {
      start = yaml.indexOf("\n", start) + 1;
    }
    return [[start, end]];
  });
}

/**
 * @param {string} yaml The front matter, with its `---` fences
 * @returns {{ title: string, type: string }}
 */
function titleAndType(yaml) {
  const document = parseDocument(yaml.replaceAll(/^---/gmu, ""));
  /** @param {string} field */
  const text = (field) => {
    const value = document.get(field);
    return typeof value === "string" ? value : "";
  };
  return { title: text("title"), type: text("type") };
}

/**
 * Makes each space in a pattern match any whitespace, including a line break
 * and the `>` of a wrapped blockquote. A space inside a character class
 * matches one whitespace character.
 * @param {string} pattern
 */
function flexibleSpaces(pattern) {
  let result = "";
  let inClass = false;
  for (let i = 0; i < pattern.length; i++) {
    const char = pattern.charAt(i);
    if (char === "\\") {
      result += char + pattern.charAt(i + 1);
      i++;
    } else if (char === "[") {
      inClass = true;
      result += char;
    } else if (char === "]") {
      inClass = false;
      result += char;
    } else if (char === " ") {
      result += inClass ? "\\s" : "[\\s>]+";
    } else {
      result += char;
    }
  }
  return result;
}

const COMPILED = RULES.map((rule) => {
  const source = flexibleSpaces(rule.pattern);
  const start = rule.sentenceStart ? "(?<=^\\s*|[.!?:]\\s+)" : "";
  const bounded = rule.bare
    ? source
    : // Not part of a longer word, a hyphenated word or a hostname
      `${start}(?<![\\w.-])(?:${source})(?![\\w-]|\\.\\w)`;
  return {
    rule,
    regex: new RegExp(bounded, rule.caseSensitive ? "gu" : "giu"),
  };
});

/**
 * Whether the end of some text is inside an open quotation.
 * @param {string} text
 */
function insideQuotes(text) {
  const straight = text.split('"').length - 1;
  return straight % 2 === 1 || text.lastIndexOf("“") > text.lastIndexOf("”");
}

/**
 * @param {import("mdast").Nodes} node
 * @returns {string}
 */
export function plainText(node) {
  if ("value" in node) return node.value;
  if ("children" in node) return node.children.map(plainText).join("");
  return "";
}

const remarkLintProse = lintRule(
  {
    origin: "remark-lint:prose",
    url: "https://github.com/xenforo-ltd/docs/blob/main/.github/STYLE_GUIDE.md",
  },
  /** @param {import("mdast").Root} tree */
  (tree, file) => {
    const source = String(file);
    const points = location(file);

    /**
     * Reports every rule that matches a run of prose.
     * @param {number} start Offset of the text in the file
     * @param {string} text
     * @param {boolean} startsSentence Whether the text begins a sentence
     */
    function check(start, text, startsSentence) {
      // Search the source rather than the node value, so positions are exact
      const urls = [...text.matchAll(URL)].map((url) => [
        url.index,
        url.index + url[0].length,
      ]);
      for (const { rule, regex } of COMPILED) {
        for (const match of text.matchAll(regex)) {
          const index = match.index;
          if (urls.some(([from, to]) => index >= from && index < to)) continue;
          if (
            rule.sentenceStart &&
            !startsSentence &&
            /^\s*$/u.test(text.slice(0, index))
          ) {
            continue;
          }
          // A pattern in quotation marks is being mentioned, not used
          if (insideQuotes(text.slice(0, index))) continue;
          const from = points.toPoint(start + match.index);
          const to = points.toPoint(start + match.index + match[0].length);
          if (!from || !to) continue;
          const matched = match[0].replaceAll(/\s+/gu, " ");
          file.message(`"${matched}": ${rule.message}`, {
            start: from,
            end: to,
          });
        }
      }
    }

    visit(tree, (node, index, parent) => {
      if (node.type === "strong") return SKIP;

      // The title and description are prose too: readers see both
      if (node.type === "yaml") {
        const offset = node.position?.start.offset;
        const end = node.position?.end.offset;
        if (offset === undefined || end === undefined) return;
        for (const [from, to] of proseValues(source.slice(offset, end))) {
          check(offset + from, source.slice(offset + from, offset + to), true);
        }
        const { title, type } = titleAndType(source.slice(offset, end));
        if (isTitleTooLong({ title, type })) {
          file.message(
            `The title is ${String(title.length)} characters. Keep it to ${String(TITLE_LIMIT)}, and put the detail in the description.`,
            node,
          );
        }
        return;
      }

      if (node.type === "link" || node.type === "definition") {
        if (/[?&]utm_[a-z]+=/iu.test(node.url)) {
          file.message(
            "Remove the tracking parameter from this link URL.",
            node,
          );
        }
      }

      if (node.type === "link" || node.type === "linkReference") {
        const text = plainText(node).trim();
        if (VAGUE_LINK_TEXT.has(text.toLowerCase())) {
          file.message(
            `"${text.toLowerCase()}": use link text that names the destination.`,
            node,
          );
        }
        // An autolink's text is its URL, not prose
        if (node.type === "link" && text === node.url) return SKIP;
        return;
      }

      if (node.type !== "text") return;
      const start = node.position?.start.offset;
      const end = node.position?.end.offset;
      if (start === undefined || end === undefined) return;

      // Text after a link or code span starts a sentence only if what
      // comes before it ends one
      const previous =
        parent && index !== undefined && index > 0
          ? parent.children[index - 1]
          : undefined;
      const startsSentence =
        !previous || /[.!?:]\s*$/u.test(plainText(previous));

      check(start, source.slice(start, end), startsSentence);
    });
  },
);

export default remarkLintProse;
