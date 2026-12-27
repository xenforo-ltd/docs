// Just enough PHP reading to follow how a class builds its CLI definition.

const STRING = /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/.source;

/**
 * Replaces comments with nothing, leaving strings alone.
 *
 * @param {string} code
 * @returns {string}
 */
export function stripComments(code) {
  return code.replace(
    new RegExp(`(${STRING})|//[^\\n]*|#(?!\\[)[^\\n]*|/\\*[\\s\\S]*?\\*/`, "g"),
    (_match, /** @type {unknown} */ string) =>
      typeof string === "string" ? string : "",
  );
}

/**
 * Finds the bracket that closes the one at `open`.
 *
 * @param {string} code Without comments.
 * @param {number} open
 * @returns {number}
 */
export function closing(code, open) {
  const token = new RegExp(`${STRING}|[()[\\]{}]`, "g");
  token.lastIndex = open;
  let depth = 0;

  for (let match = token.exec(code); match; match = token.exec(code)) {
    if ("([{".includes(match[0])) {
      depth++;
    } else if (")]}".includes(match[0]) && --depth === 0) {
      return match.index;
    }
  }
  return code.length;
}

/**
 * @param {string} code
 * @param {string} separator One character.
 * @returns {string[]} The parts outside any string or bracket, trimmed.
 */
export function splitTopLevel(code, separator) {
  const token = new RegExp(`${STRING}|[()[\\]{}]|\\${separator}`, "g");
  /** @type {string[]} */
  const parts = [];
  let depth = 0;
  let start = 0;

  for (let match = token.exec(code); match; match = token.exec(code)) {
    if ("([{".includes(match[0])) {
      depth++;
    } else if (")]}".includes(match[0])) {
      depth--;
    } else if (match[0] === separator && depth === 0) {
      parts.push(code.slice(start, match.index));
      start = match.index + 1;
    }
  }
  parts.push(code.slice(start));
  return parts.map((part) => part.trim()).filter(Boolean);
}

/**
 * @param {string} body A method's body, without comments.
 * @returns {string} The body without the contents of its blocks: what runs
 * whatever its conditions are.
 */
export function withoutBlocks(body) {
  const token = new RegExp(`${STRING}|\\{`, "g");
  let result = "";
  let start = 0;

  for (let match = token.exec(body); match; match = token.exec(body)) {
    if (match[0] === "{") {
      result += `${body.slice(start, match.index)};`;
      start = closing(body, match.index) + 1;
      token.lastIndex = start;
    }
  }
  return result + body.slice(start);
}

/**
 * @param {string} source The contents of a PHP file.
 * @param {string} method
 * @returns {string[] | null} The method's parameters as written, or `null` if
 * the file doesn't declare it. A last `...` stands for the arguments a method
 * reads with `func_get_args()`. PHP ignores the case of method names.
 */
export function methodParameters(source, method) {
  const code = stripComments(source);
  const found = new RegExp(`\\bfunction\\s+${method}\\s*\\(`, "i").exec(code);
  if (!found) {
    return null;
  }
  const open = found.index + found[0].length - 1;
  const close = closing(code, open);
  const parameters = splitTopLevel(code.slice(open + 1, close), ",");
  const start = close + code.slice(close).search(/[{;]/);
  const body =
    code[start] === "{" ? code.slice(start, closing(code, start)) : "";

  return body.includes("func_get_args(") ? [...parameters, "..."] : parameters;
}

/**
 * @typedef {object} PhpClass
 * @property {string} name Fully qualified.
 * @property {string | null} parent Fully qualified.
 * @property {boolean} isAbstract
 * @property {Map<string, string>} methods Bodies by method name.
 * @property {Map<string, string>} constants Expressions by constant name.
 * @property {Map<string, string>} properties Default expressions by property
 * name, without the `$`.
 */

/**
 * @param {string} source The contents of a PHP file.
 * @returns {PhpClass | null} The class it declares, if any.
 */
export function parseClass(source) {
  const code = stripComments(source);
  const declaration =
    /^\s*(abstract\s+)?(?:final\s+)?class\s+(\w+)(?:\s+extends\s+([\w\\]+))?/m.exec(
      code,
    );
  if (!declaration) {
    return null;
  }
  const [, abstract, shortName, parent] = declaration;
  const namespace = /^namespace\s+([\w\\]+);/m.exec(code)?.[1] ?? "";
  const imports = new Map(
    [...code.matchAll(/^use\s+([\w\\]+)(?:\s+as\s+(\w+))?;/gm)].map(
      ([, name, alias]) => [
        alias || name.slice(name.lastIndexOf("\\") + 1),
        name,
      ],
    ),
  );

  /** @param {string} name */
  const qualify = (name) =>
    name.startsWith("\\")
      ? name.slice(1)
      : (imports.get(name) ?? `${namespace}\\${name}`);

  /** @type {Map<string, string>} */
  const methods = new Map();
  for (const match of code.matchAll(/\bfunction\s+(\w+)\s*\(/g)) {
    const parameters = closing(code, match.index + match[0].length - 1);
    const open = code.slice(parameters).search(/[{;]/) + parameters;
    if (code[open] === "{") {
      methods.set(match[1], code.slice(open + 1, closing(code, open)));
    }
  }

  const constants = new Map(
    [
      ...code.matchAll(
        new RegExp(`\\bconst\\s+(\\w+)\\s*=\\s*((?:${STRING}|[^;'"])+);`, "g"),
      ),
    ].map(([, name, value]) => [name, value]),
  );

  const properties = new Map(
    [
      ...code.matchAll(
        new RegExp(
          `\\b(?:public|protected|private)\\s+(?:static\\s+)?(?:[?\\w\\\\|]+\\s+)?\\$(\\w+)\\s*=\\s*((?:${STRING}|[^;'"])+);`,
          "g",
        ),
      ),
    ].map(([, name, value]) => [name, value]),
  );

  return {
    constants,
    properties,
    name: `${namespace}\\${shortName}`,
    parent: parent ? qualify(parent) : null,
    isAbstract: Boolean(abstract),
    methods,
  };
}

/**
 * @param {string} source The contents of a PHP file.
 * @param {string} property Such as `defaultFilters`.
 * @returns {[string, string][]} The `'name' => 'value'` pairs of its array.
 */
export function propertyPairs(source, property) {
  const code = stripComments(source);
  const start = new RegExp(`\\$${property}\\s*=\\s*\\[`).exec(code);
  if (!start) {
    return [];
  }
  const open = start.index + start[0].length - 1;

  return [
    ...code
      .slice(open, closing(code, open))
      .matchAll(/'(\w+)'\s*=>\s*'(\w+)'/g),
  ].map(([, name, value]) => [name, value]);
}

/**
 * The prose of a doc comment: its summary and any `@deprecated` note. Type
 * annotations are left out.
 *
 * @param {string} comment Without the comment markers at either end.
 * @returns {string | null}
 */
export function commentText(comment) {
  const lines = comment
    .split("\n")
    .map((line) => line.replace(/^\s*(?:\*|\/\/)?/, "").trim());
  const tag = lines.findIndex((line) => line.startsWith("@"));
  const summary = tag === -1 ? lines : lines.slice(0, tag);
  const deprecated = lines.filter((line) => line.startsWith("@deprecated"));

  return [...summary, ...deprecated].filter(Boolean).join(" ") || null;
}

/**
 * @param {string} source The contents of a PHP file.
 * @param {string} method
 * @returns {string | null} The text of the method's doc comment.
 */
export function methodDescription(source, method) {
  const found = new RegExp(
    `/\\*\\*((?:(?!\\*/)[\\s\\S])*)\\*/\\s*(?:(?:public|protected|static)\\s+)*function\\s+${method}\\b`,
  ).exec(source);

  return found ? commentText(found[1]) : null;
}
