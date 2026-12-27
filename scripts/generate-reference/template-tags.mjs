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

/** Methods and variables that read the children of a tag inside the tag. */
const INNER_TAGS = /** @type {const} */ ([
  { method: "compileOptionChildren", variable: "$child", tag: "xf:option" },
  { method: "compileExpectedCell", variable: "$grandchild", tag: "xf:main" },
]);

/**
 * The tags that only work inside another tag, such as `xf:else`. The
 * compiler doesn't register them: the outer tag looks for them itself.
 *
 * @type {import("./index.mjs").NestedTags}
 */
export function nestedTags(source, addOns) {
  if (!addOns.includes("XF")) {
    return [];
  }
  const registered = propertyPairs(
    source.read("src/XF/Template/Compiler.php") ?? "",
    "defaultTags",
  );
  const names = new Set(registered.map(([tag]) => tag));
  /** @type {Map<string, Set<string>>} */
  const parents = new Map();

  for (const [tag, className] of registered) {
    const classes = lineage(source, className);
    const seen = new Set();
    const waiting = ["compile"];

    for (let method = waiting.pop(); method; method = waiting.pop()) {
      const name = method;
      const body = classes
        .find(({ methods }) => methods.has(name))
        ?.methods.get(name);
      if (seen.has(name) || body === undefined) {
        continue;
      }
      seen.add(name);
      waiting.push(
        ...[...body.matchAll(/\$this->(\w+)\(/g)].map(([, called]) => called),
      );

      for (const [, variable, one, several = ""] of body.matchAll(
        /->isNamedTag\((\$\w+),\s*(?:'([\w-]+)'|\[([^\]]*)\])/g,
      )) {
        const nested = one
          ? [one]
          : [...several.matchAll(/'([\w-]+)'/g)].map(([, value]) => value);
        const inner = INNER_TAGS.find(
          (entry) => entry.method === name && entry.variable === variable,
        );
        for (const child of nested.filter((value) => !names.has(value))) {
          parents.set(
            child,
            (parents.get(child) ?? new Set()).add(inner?.tag ?? `xf:${tag}`),
          );
        }
      }
    }
  }

  return [...parents].map(([name, tags]) => ({
    name: `xf:${name}`,
    parents: [...tags].sort(),
  }));
}

/**
 * @param {import("./source.mjs").Source} source
 * @param {string} name A tag's class.
 * @returns {import("./php.mjs").PhpClass[]} The class, then the ones it
 *   extends.
 */
function lineage(source, name) {
  const parsed = parseClass(source.read(`${TAGS}/${name}.php`) ?? "");
  return parsed
    ? [
        parsed,
        ...(parsed.parent
          ? lineage(source, parsed.parent.split("\\").at(-1) ?? "")
          : []),
      ]
    : [];
}
