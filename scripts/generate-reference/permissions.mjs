import { readRows, text } from "./xml.mjs";

export const kind = "permission";
export const file = "permissions";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "permissions", "permission").map((row) => {
      const group = text(row.permission_group_id);
      const permission = text(row.permission_id);
      const nativeId = `${group}.${permission}`;

      return {
        addOn,
        nativeId,
        title: lookup.title(`permission.${group}_${permission}`, nativeId),
        description: null,
        group,
        interfaceGroup: text(row.interface_group_id),
        type: text(row.permission_type),
        displayOrder: Number(text(row.display_order)),
      };
    }),
  );
}

/** @type {import("./index.mjs").GroupTitles} */
export function groupTitles(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    readRows(
      source,
      addOn,
      "permission_interface_groups",
      "interface_group",
    ).map((row) => {
      const id = text(row.interface_group_id);
      return /** @type {[string, string]} */ ([
        id,
        lookup.title(`permission_interface.${id}`, id),
      ]);
    }),
  );
}
