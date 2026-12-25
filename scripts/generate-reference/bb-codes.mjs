// Core BB codes come from the rule set class; custom ones from add-on data.
import { plainText } from "./phrases.mjs";
import { readRows, text } from "./xml.mjs";

export const kind = "bb-code";
export const file = "bb-codes";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  const ruleSet = addOns.includes("XF")
    ? (source.read("src/XF/BbCode/RuleSet.php") ?? "")
    : "";
  const core = [...ruleSet.matchAll(/->addTag\(\s*'(\w+)'/g)].map(
    ([, nativeId]) => ({
      addOn: "XF",
      nativeId,
      // Most core tags have no help phrase, so their absence isn't recorded.
      title: plainText(
        lookup.optional(`bb_code_help_${nativeId}_title`) ?? nativeId,
      ),
      description: lookup.optional(`bb_code_help_${nativeId}_desc`),
    }),
  );
  const custom = addOns.flatMap((addOn) =>
    readRows(source, addOn, "bb_codes", "bb_code").map((row) => {
      const nativeId = text(row.bb_code_id);

      return {
        addOn,
        nativeId,
        title: lookup.title(`custom_bb_code_title.${nativeId}`, nativeId),
        description: lookup.optional(`custom_bb_code_desc.${nativeId}`),
      };
    }),
  );

  return [...core, ...custom];
}
