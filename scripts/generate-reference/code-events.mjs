import { plainText } from "./phrases.mjs";
import { readRows, text } from "./xml.mjs";

export const kind = "code-event";
export const file = "code-events";

// `<li><code><em>type</em> $name</code> - description</li>`
const LISTED_ARGUMENT =
  /<li>\s*<code>\s*<em>([\s\S]*?)<\/em>\s*([^<]*?)\s*<\/code>\s*(?:-\s*)?([\s\S]*?)\s*<\/li>/g;

/**
 * Older events have no `arguments` attribute, only a list in the description.
 *
 * @param {string} description
 */
const listedArguments = (description) =>
  [...description.matchAll(LISTED_ARGUMENT)].map(
    ([, type, name, explanation]) => ({
      name: plainText(name),
      type: plainText(type),
      description: explanation,
    }),
  );

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "code_events", "event").map((row) => {
      const nativeId = text(row.event_id);

      return {
        addOn,
        nativeId,
        title: nativeId,
        description: text(row).trim() || null,
        hint: text(row.hint_description) || null,
        arguments:
          row.arguments === undefined
            ? listedArguments(text(row))
            : /** @type {unknown} */ (JSON.parse(text(row.arguments) || "[]")),
      };
    }),
  );
}
