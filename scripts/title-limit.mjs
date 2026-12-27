// The longest title a page may have. Titles are sidebar entries and link text,
// so detail that doesn't fit belongs in the description.

/** In characters. */
export const TITLE_LIMIT = 40;

/** Titled after a symptom or an interface label, which can't be shortened. */
const EXEMPT_TYPES = new Set(["reference", "troubleshooting"]);

/**
 * @param {{ title: string, type: string }} page
 * @returns {boolean}
 */
export function isTitleTooLong({ title, type }) {
  return !EXEMPT_TYPES.has(type) && title.length > TITLE_LIMIT;
}
