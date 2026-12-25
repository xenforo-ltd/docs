import { readRows, text } from "./xml.mjs";

export const kind = "code-event";
export const file = "code-events";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "code_events", "event").map((row) => {
      const nativeId = text(row.event_id);

      return {
        addOn,
        nativeId,
        title: nativeId,
        description: text(row).trim() || null,
        hint: text(row.hint_description) || null,
        arguments: /** @type {unknown} */ (
          JSON.parse(text(row.arguments) || "[]")
        ),
      };
    }),
  );
}
