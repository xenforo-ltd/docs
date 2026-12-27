import { readRows, text } from "./xml.mjs";

export const kind = "cron";
export const file = "cron";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "cron", "entry").map((row) => {
      const nativeId = text(row.entry_id);

      return {
        addOn,
        nativeId,
        title: lookup.title(`cron_entry.${nativeId}`, nativeId),
        description: null,
        active: text(row.active) === "1",
        runRules: /** @type {unknown} */ (JSON.parse(text(row) || "{}")),
      };
    }),
  );
}
