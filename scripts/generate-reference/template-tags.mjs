// The `<xf:…>` tags the template compiler knows.
import { methodDescription, propertyPairs } from "./php.mjs";

export const kind = "template-tag";
export const file = "template-tags";

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  if (!addOns.includes("XF")) {
    return [];
  }
  const compiler = source.read("src/XF/Template/Compiler.php") ?? "";

  return propertyPairs(compiler, "defaultTags").map(([nativeId, name]) => ({
    addOn: "XF",
    nativeId,
    title: `xf:${nativeId}`,
    description: methodDescription(
      source.read(`src/XF/Template/Compiler/Tag/${name}.php`) ?? "",
      "compile",
    ),
    class: `XF\\Template\\Compiler\\Tag\\${name}`,
  }));
}
