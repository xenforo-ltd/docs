// The user and page criteria an administrator can tick, read from the form that
// offers them: `helper_criteria` and the add-on modifications to it.
import { readRows, text } from "./xml.mjs";

export const kind = "criteria";
export const file = "criteria";

const RULE = /name="(user|page)_criteria\[(\w+)\]\[rule\]"/g;
const LABEL = /label="\{\{\s*phrase\('([^']+)'\)\s*\}\}"/;

/**
 * @param {import("./source.mjs").Source} source
 * @param {string} addOn
 * @returns {string[]}
 */
function formSources(source, addOn) {
  const templates = readRows(source, addOn, "templates", "template")
    .filter((row) => text(row.title) === "helper_criteria")
    .map((row) => text(row));
  const modifications = readRows(
    source,
    addOn,
    "template_modifications",
    "modification",
  )
    .filter((row) => text(row.template) === "helper_criteria")
    .map((row) => text(row.replace));

  return [...templates, ...modifications];
}

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    formSources(source, addOn).flatMap((form) => {
      const rules = [...form.matchAll(RULE)];

      return rules.map((match, index) => {
        const [, type, rule] = match;
        const nativeId = `${type}.${rule}`;
        const markup = form.slice(match.index, rules[index + 1]?.index);
        const phrase = LABEL.exec(markup)?.[1];

        return {
          addOn,
          nativeId,
          title: phrase ? lookup.title(phrase, nativeId) : nativeId,
          description: null,
        };
      });
    }),
  );
}
