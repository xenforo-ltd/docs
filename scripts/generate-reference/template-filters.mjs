import { templaterHandlers } from "./templater.mjs";

export const kind = "template-filter";
export const file = "template-filters";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  return templaterHandlers(source, addOns, "Filter").items;
}

/** @type {import("./index.mjs").Unresolved} */
export function unresolved(source, addOns) {
  return templaterHandlers(source, addOns, "Filter").unresolved;
}
