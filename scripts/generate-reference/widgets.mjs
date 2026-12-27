import { readRows, text } from "./xml.mjs";

export const kind = "widget";
export const file = "widgets";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "widget_definitions", "widget_definition").map(
      (row) => {
        const nativeId = text(row.definition_id);

        return {
          addOn,
          nativeId,
          title: lookup.title(`widget_def.${nativeId}`, nativeId),
          description: lookup.optional(`widget_def_desc.${nativeId}`),
        };
      },
    ),
  );
}
