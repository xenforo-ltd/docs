import { readRows, text } from "./xml.mjs";

export const kind = "route";
export const file = "routes";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "routes", "route").map((row) => {
      const path = [text(row.route_prefix), text(row.sub_name)]
        .filter(Boolean)
        .join("/");

      return {
        addOn,
        nativeId: `${text(row.route_type)}:${path}`,
        title: path,
        description: null,
        // What follows the prefix, such as `:int<node_id,title>/`
        format: text(row.format) || null,
      };
    }),
  );
}
