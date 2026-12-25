// Reads the rows of an add-on's `_data/<name>.xml` file.
import { XMLParser } from "fast-xml-parser";

/**
 * @typedef {{ [name: string]: unknown }} XmlElement
 * Attributes and child elements by name; text under `#text`.
 */

/**
 * @param {import("./source.mjs").Source} source
 * @param {string} addOn
 * @param {string} name File name without `.xml`.
 * @param {string} rowTag
 * @returns {XmlElement[]}
 */
export function readRows(source, addOn, name, rowTag) {
  const xml = source.read(`src/addons/${addOn}/_data/${name}.xml`);
  if (xml === null) {
    return [];
  }

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "",
    parseTagValue: false,
    parseAttributeValue: false,
    trimValues: false,
    // XenForo's own files; the parser's limits are for untrusted input.
    processEntities: {
      enabled: true,
      maxEntityCount: Infinity,
      maxTotalExpansions: Infinity,
      maxExpandedLength: Infinity,
    },
    isArray: (tag) => tag === rowTag || tag === "relation",
  });
  /** @type {{ parse: (xml: string) => { [root: string]: unknown } }} */
  const reader = parser;
  const document = reader.parse(xml);
  const root = Object.entries(document).find(([tag]) => tag !== "?xml")?.[1];
  // An empty root element parses to a string, which has no rows.
  const rows = /** @type {XmlElement | undefined} */ (root)?.[rowTag];

  return /** @type {XmlElement[]} */ (rows ?? []);
}

/**
 * @param {unknown} value An attribute or a child element's content.
 * @returns {string} The text, or an empty string if there is none.
 */
export function text(value) {
  if (typeof value === "string") {
    return value;
  }
  if (value && typeof value === "object" && "#text" in value) {
    return text(value["#text"]);
  }
  return "";
}
