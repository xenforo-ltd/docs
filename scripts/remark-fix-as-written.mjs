/**
 * Stops `pnpm fix:remark` rewriting text that's already right. Use it after the
 * plugins it adjusts (`remark-gfm` and `remark-directive`).
 *
 * Their serializers escape colons that need no escape (`manual\:`,
 * `https\://`), unaligned GFM tables come out with `| - |` delimiters, and bare
 * URLs are wrapped in `<>`, which MDX can't parse.
 */
import { defaultHandlers } from "mdast-util-to-markdown";

/**
 * @typedef {import("mdast-util-to-markdown").Options} ToMarkdown
 * @typedef {import("mdast-util-to-markdown").Handle} Handle
 */

/**
 * Writes each table's delimiter row with three dashes a cell.
 * @param {Handle} table
 * @returns {Handle}
 */
function threeDashes(table) {
  return (node, parent, state, info) => {
    const [head, delimiters = "", ...rows] = table(
      node,
      parent,
      state,
      info,
    ).split("\n");
    return [head, delimiters.replaceAll(/-+/gu, "---"), ...rows].join("\n");
  };
}

/**
 * Writes a URL that was bare in the source as a bare URL again. Its node
 * spans exactly its own text, with no brackets around it.
 * @param {import("mdast").Link} node
 * @param {Parameters<typeof defaultHandlers.link>[1]} parent
 * @param {Parameters<typeof defaultHandlers.link>[2]} state
 * @param {Parameters<typeof defaultHandlers.link>[3]} info
 */
function link(node, parent, state, info) {
  const child = node.children.at(0);
  const { start, end } = node.position ?? {};
  if (
    child?.type === "text" &&
    start?.offset !== undefined &&
    end?.offset === start.offset + child.value.length
  ) {
    return child.value;
  }
  return defaultHandlers.link(node, parent, state, info);
}
link.peek = defaultHandlers.link.peek;

/**
 * @param {ToMarkdown} extension
 * @returns {ToMarkdown}
 */
function adjust(extension) {
  const { extensions, handlers, unsafe } = extension;
  return {
    ...extension,
    extensions: extensions?.map(adjust),
    handlers: handlers?.table
      ? { ...handlers, table: threeDashes(handlers.table) }
      : handlers,
    unsafe: unsafe?.filter((pattern) => pattern.character !== ":"),
  };
}

/** @this {{ data: () => { toMarkdownExtensions?: ToMarkdown[] } }} */
export default function remarkFixAsWritten() {
  const data = this.data();
  data.toMarkdownExtensions = [
    ...(data.toMarkdownExtensions ?? []).map(adjust),
    { handlers: { link } },
  ];
}
