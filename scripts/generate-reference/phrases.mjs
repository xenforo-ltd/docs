// Looks up the phrases that give items their titles and descriptions.
import { readRows, text } from "./xml.mjs";

/**
 * @param {import("./source.mjs").Source} source
 * @param {string[]} addOns
 * @returns {Map<string, string>}
 */
export function loadPhrases(source, addOns) {
  return new Map(
    addOns.flatMap((addOn) =>
      readRows(source, addOn, "phrases", "phrase").map(
        (row) => /** @type {const} */ ([text(row.title), text(row).trim()]),
      ),
    ),
  );
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#039": "'" };

/**
 * Phrases are HTML; a title is the text that shows on screen.
 *
 * @param {string} html
 * @returns {string}
 */
export function plainText(html) {
  return html
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(
      /&(amp|lt|gt|quot|#039);/g,
      (_match, /** @type {keyof typeof ENTITIES} */ name) => ENTITIES[name],
    );
}

/** @typedef {ReturnType<typeof createLookup>} Lookup */

/**
 * @param {Map<string, string>} phrases
 */
export function createLookup(phrases) {
  /** @type {Set<string>} */
  const missing = new Set();

  // As XenForo does, a name ending in ":" or "..." is that phrase with the
  // same ending.
  /** @param {string} name */
  const find = (name) => {
    const ending = /(?::|\.\.\.)$/.exec(name)?.[0] ?? "";
    const phrase = phrases.get(name.slice(0, name.length - ending.length));
    return phrase === undefined ? undefined : `${phrase}${ending}`;
  };

  return {
    missing,
    /**
     * A title every item of this kind has: a missing phrase is recorded.
     *
     * @param {string} name
     * @param {string} fallback
     * @returns {string}
     */
    title(name, fallback) {
      const phrase = find(name);
      if (phrase === undefined) {
        missing.add(name);
        return fallback;
      }
      return plainText(phrase);
    },
    /**
     * A phrase that an item may well not have, such as an explanation.
     *
     * @param {string} name
     * @returns {string | null}
     */
    optional(name) {
      const phrase = find(name);
      return phrase === undefined || phrase === "" ? null : phrase;
    },
  };
}
