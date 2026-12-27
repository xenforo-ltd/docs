import { readRows, text } from "./xml.mjs";

export const kind = "acp-navigation";
export const file = "acp-navigation";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  const entries = addOns.flatMap((addOn) =>
    readRows(source, addOn, "admin_navigation", "admin_navigation_entry").map(
      (row) => {
        const nativeId = text(row.navigation_id);

        return {
          addOn,
          nativeId,
          title: lookup.title(`admin_navigation.${nativeId}`, nativeId),
          description: null,
          parent: text(row.parent_navigation_id) || null,
          link: text(row.link) || null,
          developmentOnly: text(row.development_only) === "1",
          debugOnly: text(row.debug_only) === "1",
        };
      },
    ),
  );
  const byId = new Map(entries.map((entry) => [entry.nativeId, entry]));

  return entries.map((entry) => {
    const path = [entry.title];
    const seen = new Set([entry.nativeId]);
    let { parent } = entry;

    while (parent && !seen.has(parent)) {
      seen.add(parent);
      const ancestor = byId.get(parent);
      path.unshift(ancestor?.title ?? parent);
      parent = ancestor?.parent ?? null;
    }

    return { ...entry, path };
  });
}
