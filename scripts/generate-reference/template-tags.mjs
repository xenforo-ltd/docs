// The `<xf:…>` tags the template compiler knows.
import {
  methodDescription,
  parseClass,
  propertyPairs,
  withoutBlocks,
} from "./php.mjs";

export const kind = "template-tag";
export const file = "template-tags";

const TAGS = "src/XF/Template/Compiler/Tag";

/**
 * What a tag's class checks before it compiles the tag, whatever the tag's
 * other attributes are.
 *
 * @param {import("./source.mjs").Source} source
 * @param {string} name The tag's class.
 * @returns {{ requiredAttributes: string[], empty: boolean }}
 */
function checks(source, name) {
  const methods = parseClass(source.read(`${TAGS}/${name}.php`) ?? "")?.methods;
  const compile = withoutBlocks(methods?.get("compile") ?? "");
  // Some tags do all their work in another method of the same class
  const passedOn = [...compile.matchAll(/\$this->(\w+)\(\$tag\b/g)].map(
    ([, method]) => withoutBlocks(methods?.get(method) ?? ""),
  );
  const always = [compile, ...passedOn]
    .flatMap((body) => body.match(/\$tag\s*->[^;]*;/g) ?? [])
    .join("\n");

  return {
    requiredAttributes: [
      ...always.matchAll(/->assertAttribute\('([\w-]+)'/g),
    ].map(([, attribute]) => attribute),
    empty: always.includes("->assertEmpty()"),
  };
}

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
      source.read(`${TAGS}/${name}.php`) ?? "",
      "compile",
    ),
    class: `XF\\Template\\Compiler\\Tag\\${name}`,
    ...checks(source, name),
  }));
}
