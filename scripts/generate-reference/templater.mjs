// The functions and filters a template can call: those the templater and the
// compiler define, and those add-ons register as the templater is set up.
import {
  methodDescription,
  methodParameters,
  parseClass,
  propertyPairs,
} from "./php.mjs";
import { readRows, text } from "./xml.mjs";

const TEMPLATE = "XF\\Template";

/**
 * How many of a handler's parameters XenForo fills in: the templater and the
 * escape flag, and a filter's value.
 */
const FILLED_IN = { Function: 2, Filter: 3 };

/**
 * @param {string} name A fully qualified class name.
 * @returns {string} Where the class is, from the root of the source.
 */
function classFile(name) {
  const [addOn, ...rest] = name.split("\\");
  const root = addOn === "XF" ? "src/XF" : `src/addons/${addOn}`;

  return `${root}/${rest.join("/")}.php`;
}

/**
 * Whether the class, or one it extends, has the method. PHP ignores the case of
 * method names.
 *
 * @param {import("./source.mjs").Source} source
 * @param {string} owner
 * @param {string} method
 */
function hasMethod(source, owner, method) {
  const wanted = method.toLowerCase();

  for (
    let parsed = parseClass(source.read(classFile(owner)) ?? "");
    parsed;
    parsed = parsed.parent
      ? parseClass(source.read(classFile(parsed.parent)) ?? "")
      : null
  ) {
    if ([...parsed.methods.keys()].some((m) => m.toLowerCase() === wanted)) {
      return true;
    }
  }
  return false;
}

/**
 * @param {import("./source.mjs").Source} source
 * @param {string} addOn
 * @param {string} nativeId
 * @param {string} owner The class with the method.
 * @param {string} method
 */
function handler(source, addOn, nativeId, owner, method) {
  return {
    addOn,
    nativeId,
    title: nativeId,
    description: methodDescription(source.read(classFile(owner)) ?? "", method),
    method: `${owner}::${method}`,
    parameters: methodParameters(source.read(classFile(owner)) ?? "", method),
    callable: hasMethod(source, owner, method),
  };
}

/**
 * Functions compiled into the template rather than looked up as it renders.
 *
 * @param {import("./source.mjs").Source} source
 */
function compilerFunctions(source) {
  const compiler = source.read(classFile(`${TEMPLATE}\\Compiler`)) ?? "";

  return propertyPairs(compiler, "defaultFunctions").map(([nativeId, name]) =>
    handler(
      source,
      "XF",
      nativeId,
      `${TEMPLATE}\\Compiler\\Func\\${name}`,
      "compile",
    ),
  );
}

/**
 * @param {import("./source.mjs").Source} source
 * @param {string} addOn
 * @param {"addFunction" | "addFilter"} call
 */
function registered(source, addOn, call) {
  return readRows(source, addOn, "code_event_listeners", "listener")
    .filter((row) => text(row.event_id) === "templater_setup")
    .flatMap((row) => {
      const listener = parseClass(
        source.read(classFile(text(row.callback_class))) ?? "",
      );
      const body = listener?.methods.get(text(row.callback_method)) ?? "";
      const owner = /extendClass\(\s*'([\w\\]+)'/.exec(body)?.[1];
      const calls = [...body.matchAll(new RegExp(`->${call}\\(`, "g"))];
      const added = [
        ...body.matchAll(
          new RegExp(
            `->${call}\\(\\s*'(\\w+)',\\s*\\[\\s*\\$\\w+,\\s*'(\\w+)'`,
            "g",
          ),
        ),
      ];
      if (added.length !== calls.length || (added.length && !owner)) {
        throw new Error(`Can't read what ${addOn}'s templater listener adds`);
      }

      return added.map(([, nativeId, method]) =>
        handler(source, addOn, nativeId, owner ?? "", method),
      );
    });
}

/**
 * @param {import("./source.mjs").Source} source
 * @param {string[]} addOns
 * @param {"Function" | "Filter"} type
 */
export function templaterHandlers(source, addOns, type) {
  const all = registrations(source, addOns, type);

  return {
    items: all
      .filter((item) => item.callable)
      .map(({ addOn, nativeId, title, description, method, parameters }) => ({
        addOn,
        nativeId,
        title,
        description,
        method,
        // What a template passes, after the parameters XenForo fills in. A
        // compiled function reads its arguments itself.
        arguments: method.startsWith(`${TEMPLATE}\\Compiler\\`)
          ? null
          : (parameters?.slice(FILLED_IN[type]) ?? null),
      })),
    // Registrations XenForo could not call: there is no such method.
    unresolved: all
      .filter((item) => !item.callable)
      .map((item) => item.nativeId)
      .sort(),
  };
}

/**
 * @param {import("./source.mjs").Source} source
 * @param {string[]} addOns
 * @param {"Function" | "Filter"} type
 */
function registrations(source, addOns, type) {
  const templater = `${TEMPLATE}\\Templater`;
  const core = addOns.includes("XF")
    ? propertyPairs(
        source.read(classFile(templater)) ?? "",
        `default${type}s`,
      ).map(([nativeId, method]) =>
        handler(source, "XF", nativeId, templater, method),
      )
    : [];
  // A templater function of the same name is what the compiled one calls.
  const names = new Set(core.map((item) => item.nativeId));
  const compiled =
    type === "Function" && addOns.includes("XF")
      ? compilerFunctions(source).filter((item) => !names.has(item.nativeId))
      : [];

  return [
    ...core,
    ...compiled,
    ...addOns.flatMap((addOn) => registered(source, addOn, `add${type}`)),
  ];
}
