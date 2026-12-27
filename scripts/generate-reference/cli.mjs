// CLI commands, read by following each command class's `configure()`.
import { closing, parseClass, splitTopLevel } from "./php.mjs";

export const kind = "cli";
export const file = "cli";

/**
 * @typedef {import("./php.mjs").PhpClass} PhpClass
 * @typedef {Map<string, PhpClass>} Classes
 * @typedef {string | string[] | { [key: string]: string } | undefined} Value
 */

/**
 * @typedef {object} CliOption
 * @property {string} name `--force` for an option, `id` for an argument.
 * @property {"argument" | "option"} type
 * @property {string | null} shortcut
 * @property {"none" | "optional" | "required"} value
 * @property {boolean} multiple Takes an array of values.
 * @property {string | null} description
 */

/**
 * @typedef {object} Definition
 * @property {string | null} command
 * @property {string | null} description
 * @property {boolean} hidden
 * @property {CliOption[]} options
 */

/**
 * @param {Classes} classes
 * @param {PhpClass | undefined} start
 * @param {string} method
 * @returns {{ body: string, owner: PhpClass } | null}
 */
function findMethod(classes, start, method) {
  for (
    let owner = start;
    owner;
    owner = classes.get(owner.parent ?? "") ?? undefined
  ) {
    const body = owner.methods.get(method);
    if (body !== undefined) {
      return { body, owner };
    }
  }
  return null;
}

/**
 * Evaluates the string and array expressions used in command definitions.
 * Anything else is `undefined`.
 *
 * @param {string} expression
 * @param {{ classes: Classes, command: PhpClass, body: string }} scope
 * @returns {Value}
 */
function evaluate(expression, scope) {
  const { classes, command, body } = scope;
  const parts = splitTopLevel(expression, ".");

  if (parts.length > 1) {
    const values = parts.map((part) => evaluate(part, scope));
    return values.every((value) => typeof value === "string")
      ? values.join("")
      : undefined;
  }

  const code = parts[0] ?? "";
  let match;

  if (/^'[\s\S]*'$/.test(code)) {
    return code.slice(1, -1).replace(/\\(['\\])/g, "$1");
  }
  if (/^"[\s\S]*"$/.test(code)) {
    return code
      .slice(1, -1)
      .replace(/\{(\$this->\w+)\}/g, (/** @type {string} */ all, code) => {
        const value = evaluate(String(code), scope);
        return typeof value === "string" ? value : all;
      })
      .replace(
        /\{?\$(\w+)(?:\[['"]?(\w+)['"]?\])?\}?/g,
        (/** @type {string} */ all, /** @type {string} */ name, key) => {
          const value = evaluate(
            typeof key === "string" ? `$${name}[${key}]` : `$${name}`,
            scope,
          );
          return typeof value === "string" ? value : all;
        },
      )
      .replace(/\\(["\\$])/g, "$1");
  }
  if ((match = /^(?:self|static)::(\w+)$/.exec(code))) {
    for (
      let owner = /** @type {PhpClass | undefined} */ (command);
      owner;
      owner = classes.get(owner.parent ?? "")
    ) {
      const value = owner.constants.get(match[1]);
      if (value !== undefined) {
        return evaluate(value, scope);
      }
    }
    return undefined;
  }
  if ((match = /^\$this->(\w+)$/.exec(code))) {
    for (
      let owner = /** @type {PhpClass | undefined} */ (command);
      owner;
      owner = classes.get(owner.parent ?? "")
    ) {
      const value = owner.properties.get(match[1]);
      if (value !== undefined) {
        return evaluate(value, scope);
      }
    }
    return undefined;
  }
  if ((match = /^strtolower\(([\s\S]+)\)$/.exec(code))) {
    const value = evaluate(match[1], scope);
    return typeof value === "string" ? value.toLowerCase() : undefined;
  }
  if ((match = /^\$this->(\w+)\(\)$/.exec(code))) {
    const method = findMethod(classes, command, match[1]);
    const returned = method && /\breturn\s+([\s\S]+?);/.exec(method.body);
    return returned
      ? evaluate(returned[1], { classes, command, body: method.body })
      : undefined;
  }
  if ((match = /^\$(\w+)\[['"]?(\w+)['"]?\]$/.exec(code))) {
    const array = evaluate(`$${match[1]}`, scope);
    return array && typeof array === "object" && !Array.isArray(array)
      ? array[match[2]]
      : undefined;
  }
  if ((match = /^\$(\w+)$/.exec(code))) {
    const assigned = new RegExp(`\\$${match[1]}\\s*=\\s*([^;]+);`).exec(body);
    return assigned ? evaluate(assigned[1], scope) : undefined;
  }
  if ((match = /^implode\(([\s\S]+)\)$/.exec(code))) {
    const [glue, list] = splitTopLevel(match[1], ",").map((argument) =>
      evaluate(argument, scope),
    );
    return typeof glue === "string" && Array.isArray(list)
      ? list.join(glue)
      : undefined;
  }
  if (/^\[[\s\S]*\]$/.test(code)) {
    const entries = splitTopLevel(code.slice(1, -1), ",").map((entry) => {
      const pair = /^('[^']*')\s*=>\s*([\s\S]+)$/.exec(entry);
      const key = pair ? evaluate(pair[1], scope) : undefined;
      return /** @type {const} */ ([
        typeof key === "string" ? key : undefined,
        evaluate(pair ? pair[2] : entry, scope),
      ]);
    });
    // Only string lists and string maps are ever needed.
    const strings = entries.filter(
      /** @returns {pair is readonly [string | undefined, string]} */
      (pair) => typeof pair[1] === "string",
    );
    return strings.every(([key]) => key === undefined)
      ? strings.map(([, value]) => value)
      : Object.fromEntries(strings.map(([key, value]) => [String(key), value]));
  }
  return undefined;
}

/**
 * Runs the definition calls of one method, in the order they appear.
 *
 * @param {{ classes: Classes, command: PhpClass, definition: Definition }} state
 * @param {string} name
 * @param {PhpClass | undefined} from Where to start looking for the method.
 */
function run(state, name, from) {
  const { classes, command, definition } = state;
  const method = findMethod(classes, from, name);
  if (!method) {
    return;
  }
  const { body, owner } = method;
  const calls =
    /parent::(\w+)\(|->(setName|setDescription|setHidden|addOption|addArgument)\(|\$this->(\w+)\(\)/g;

  for (const match of body.matchAll(calls)) {
    const [, parentMethod, call, helper] = match;

    if (parentMethod) {
      run(state, parentMethod, classes.get(owner.parent ?? ""));
      continue;
    }
    if (helper) {
      // Only helpers that add to the definition; getters are evaluated in place.
      const target = findMethod(classes, command, helper);
      if (target && /(->add(Option|Argument)|parent::)/.test(target.body)) {
        run(state, helper, command);
      }
      continue;
    }

    const open = match.index + match[0].length - 1;
    const args = splitTopLevel(body.slice(open + 1, closing(body, open)), ",");

    /** @param {string | undefined} argument */
    const string = (argument) => {
      if (argument === undefined || argument === "null") {
        return null;
      }
      const value = evaluate(argument, { classes, command, body });
      if (typeof value !== "string") {
        throw new Error(`Can't read \`${argument}\` in ${command.name}`);
      }
      return value;
    };

    /**
     * @param {string | undefined} argument
     * @returns {string | null} The default when it's a value to show.
     */
    const defaultOf = (argument) => {
      if (
        argument === undefined ||
        /^(?:null|false|true|\[\])$/.test(argument)
      ) {
        return null;
      }
      if (/^-?\d+$/.test(argument)) {
        return argument;
      }
      const value = evaluate(argument, { classes, command, body });
      return typeof value === "string" && value !== "" ? value : null;
    };

    if (call === "setName") {
      definition.command = string(args[0]);
    } else if (call === "setDescription") {
      definition.description = string(args[0]);
    } else if (call === "setHidden") {
      definition.hidden = args[0] !== "false";
    } else if (call === "addArgument") {
      definition.options.push({
        name: string(args[0]) ?? "",
        type: "argument",
        shortcut: null,
        value: args[1]?.includes("REQUIRED") ? "required" : "optional",
        multiple: args[1]?.includes("IS_ARRAY") ?? false,
        description: string(args[2]),
        default: defaultOf(args[3]),
      });
    } else {
      const shortcut = string(args[1]);
      const mode = args[2] ?? "";
      definition.options.push({
        name: `--${string(args[0]) ?? ""}`,
        type: "option",
        shortcut: shortcut === null ? null : `-${shortcut}`,
        value: mode.includes("VALUE_REQUIRED")
          ? "required"
          : mode.includes("VALUE_OPTIONAL")
            ? "optional"
            : "none",
        multiple: mode.includes("VALUE_IS_ARRAY"),
        description: string(args[3]),
        default: defaultOf(args[4]),
      });
    }
  }
}

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns) {
  /** @type {Classes} */
  const classes = new Map();
  /** @type {{ addOn: string, command: PhpClass }[]} */
  const concrete = [];

  for (const addOn of addOns) {
    const root = addOn === "XF" ? "src/XF" : `src/addons/${addOn}`;

    for (const path of source.list(`${root}/Cli/Command`)) {
      const parsed = path.endsWith(".php")
        ? parseClass(source.read(path) ?? "")
        : null;
      if (parsed) {
        classes.set(parsed.name, parsed);
        if (!parsed.isAbstract) {
          concrete.push({ addOn, command: parsed });
        }
      }
    }
  }

  return concrete.flatMap(({ addOn, command }) => {
    /** @type {Definition} */
    const definition = {
      command: null,
      description: null,
      hidden: false,
      options: [],
    };
    run({ classes, command, definition }, "configure", command);

    // Symfony's other way to describe a command
    const fallback = command.properties.get("defaultDescription");
    if (definition.description === null && fallback !== undefined) {
      const value = evaluate(fallback, { classes, command, body: "" });
      definition.description = typeof value === "string" ? value : null;
    }

    // Hidden commands are ones XenForo runs itself.
    return definition.command && !definition.hidden
      ? [
          {
            addOn,
            nativeId: definition.command,
            title: definition.command,
            description: definition.description,
            command: definition.command,
            options: definition.options,
          },
        ]
      : [];
  });
}
