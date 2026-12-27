// The column types an entity's structure can use: the constants `Entity`
// declares ahead of its relation types.
import { commentText } from "./php.mjs";

export const kind = "entity-column-type";
export const file = "entity-column-types";

// Any comments, then a constant holding a number.
const CONSTANT =
  /((?:[ \t]*(?:\/\/[^\n]*|\/\*\*(?:(?!\*\/)[\s\S])*\*\/)\n)*)[ \t]*public const (\w+)\s*=\s*(0x[0-9a-fA-F]+|\d+);/g;

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  if (!addOns.includes("XF")) {
    return [];
  }
  const entity = source.read("src/XF/Mvc/Entity/Entity.php") ?? "";
  const [types] = entity.split(/public const TO_ONE\b/);

  return (
    [...types.matchAll(CONSTANT)]
      // A flag set on the types that need decoding, not a type itself.
      .filter(([, , name]) => name !== "REQUIRES_DECODING")
      .map(([, comment, nativeId, value]) => ({
        addOn: "XF",
        nativeId,
        title: nativeId,
        description: commentText(comment.replace(/\/\*\*|\*\//g, "")),
        value: Number(value),
      }))
  );
}
