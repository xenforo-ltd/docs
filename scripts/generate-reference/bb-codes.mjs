// Core BB codes come from the rule set class; custom ones from add-on data.
import { plainText } from "./phrases.mjs";
import { readRows, text } from "./xml.mjs";

export const kind = "bb-code";
export const file = "bb-codes";

/**
 * The tags that share an entry on the BB code help page, by the entry's name
 * in its phrases. Every other entry is named after its tag.
 */
const SHARED_HELP = /** @type {Record<string, string>} */ ({
  left: "align",
  center: "align",
  right: "align",
  b: "b_i_u_s",
  i: "b_i_u_s",
  u: "b_i_u_s",
  s: "b_i_u_s",
  color: "color_font_size",
  font: "color_font_size",
  size: "color_font_size",
  url: "url_email",
  email: "url_email",
  td: "table",
  th: "table",
  tr: "table",
});

/** The entries that say more about a tag that already has one. */
const MORE_HELP = /** @type {Record<string, string[]>} */ ({
  url: ["url_email_advanced"],
  email: ["url_email_advanced"],
});

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  const ruleSet = addOns.includes("XF")
    ? (source.read("src/XF/BbCode/RuleSet.php") ?? "")
    : "";
  const core = [...ruleSet.matchAll(/->addTag\(\s*'(\w+)'/g)].map(
    ([, nativeId]) => {
      /** @param {string} name */
      const help = (name) => ({
        // Some core tags have no help phrase, so their absence isn't recorded.
        title: plainText(
          lookup.optional(`bb_code_help_${name}_title`) ?? nativeId,
        ),
        description: lookup.optional(`bb_code_help_${name}_desc`),
        example: lookup.optional(`bb_code_help_${name}_example`),
      });
      const more = MORE_HELP[nativeId] ?? [];

      return {
        addOn: "XF",
        nativeId,
        ...help(SHARED_HELP[nativeId] ?? nativeId),
        ...(more.length && { moreHelp: more.map(help) }),
      };
    },
  );
  const custom = addOns.flatMap((addOn) =>
    readRows(source, addOn, "bb_codes", "bb_code").map((row) => {
      const nativeId = text(row.bb_code_id);

      return {
        addOn,
        nativeId,
        title: lookup.title(`custom_bb_code_title.${nativeId}`, nativeId),
        description: lookup.optional(`custom_bb_code_desc.${nativeId}`),
        example: lookup.optional(`custom_bb_code_example.${nativeId}`),
      };
    }),
  );

  return [...core, ...custom];
}
