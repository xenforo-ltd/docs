// Style property groups: the sections of a style's properties.
import { readRows, text } from "./xml.mjs";

export const kind = "style-property";
export const file = "style-properties";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    readRows(
      source,
      addOn,
      "style_property_groups",
      "style_property_group",
    ).map((row) => {
      const nativeId = text(row.group_name);

      return {
        addOn,
        nativeId,
        title: lookup.title(`style_prop_group.${nativeId}`, text(row.title)),
        description:
          lookup.optional(`style_prop_group_desc.${nativeId}`) ??
          (text(row.description) || null),
      };
    }),
  );
}
