import { templaterHandlers } from "./templater.mjs";

export const kind = "template-function";
export const file = "template-functions";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  return templaterHandlers(source, addOns, "Function").items;
}

/** @type {import("./index.mjs").Unresolved} */
export function unresolved(source, addOns) {
  return templaterHandlers(source, addOns, "Function").unresolved;
}
