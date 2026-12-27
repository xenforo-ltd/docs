// The options pages: what each option controls, its type and its default.
import { addOnName, relativeLink } from "./context.mjs";
import {
  code,
  fence,
  fromHtml,
  heading,
  inline,
  join,
  link,
  list,
  paragraph,
  strong,
} from "./markdown.mjs";

/**
 * @typedef {import("./context.mjs").Context} Context
 * @typedef {import("./context.mjs").Page} Page
 * @typedef {import("./markdown.mjs").Block} Block
 * @typedef {import("./markdown.mjs").Phrasing} Phrasing
 */

/**
 * @typedef {import("./context.mjs").Item & {
 *   groups: string[],
 *   displayOrder: Record<string, number>,
 *   advanced: boolean,
 *   editFormat: string,
 *   params: { [name: string]: string | undefined },
 *   choices: { value: string, label: string }[],
 *   dataType: string,
 *   default: unknown,
 * }} Option
 */

const ADVANCED =
  "docs/manual/running/system/admin-control-panel/show-advanced-options.md";
const DEBUG_MODE = "docs/devs/concepts/add-ons/debugging.md";

/** Values that are only known on the reader's own board. */
const BOARD_VALUES = [
  "allowedVideoExtensions",
  "serverMaxFileSize",
  "suggestedUrl",
];

/**
 * @param {string} html
 * @returns {string} The description without the sentences about this board.
 */
export const withoutBoardValues = (html) =>
  html
    .replaceAll(
      new RegExp(
        String.raw`[^.<>]*(?:<b>)?\{(?:${BOARD_VALUES.join("|")})\}(?:</b>)?[^.<>]*\.?`,
        "gu",
      ),
      "",
    )
    .trim();

/**
 * @param {Option} option
 * @param {boolean} [one] Whether there's one of them.
 * @returns {string} Such as `days`, or an empty string.
 */
function unit({ params }, one = false) {
  const { units = "" } = params;
  if (units === "KB" || units === "%") {
    return units;
  }
  return one ? units.toLowerCase().replace(/s$/u, "") : units.toLowerCase();
}

/**
 * @param {Option} option
 * @param {string} value
 * @returns {string} Such as `30 days` or `50%`.
 */
function amount(option, value) {
  const name = unit(option, value === "1");
  return name === "%" ? `${value}%` : [value, name].filter(Boolean).join(" ");
}

/**
 * @param {Option} option
 * @returns {string} Such as `a whole number from 1 to 100, in days`.
 */
function number(option) {
  const { params, dataType } = option;
  const min =
    params.min ??
    (dataType === "positive_integer"
      ? "1"
      : dataType === "unsigned_integer"
        ? "0"
        : undefined);
  const range =
    min !== undefined && params.max !== undefined
      ? ` from ${min} to ${params.max}`
      : min !== undefined
        ? `, ${min} or more`
        : params.max !== undefined
          ? `, up to ${params.max}`
          : "";
  const name = unit(option);
  return `a whole number${range}${name && `, ${name === "%" ? "as a percentage" : `in ${name}`}`}`;
}

/** @type {Record<string, string>} */
const SAVED_AS = {
  array: "several values",
  boolean: "on or off",
  integer: "a whole number",
  positive_integer: "a whole number",
  string: "text",
  unsigned_integer: "a whole number",
};

/** @param {string} value */
const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

/**
 * @param {Option} option
 * @returns {string} What a reader can enter or choose.
 */
export function type(option) {
  const { editFormat, dataType, params, choices } = option;
  const labels = choices.map(({ label }) => label).join("; ");

  switch (editFormat) {
    case "onoff":
      return "On or off";
    case "radio":
    case "select":
      return `One of: ${labels}`;
    case "checkbox":
      return `Any of: ${labels}`;
    case "spinbox":
      return capitalize(number(option));
    case "textbox":
      if (dataType !== "string") {
        return capitalize(number(option));
      }
      if (params.type === "email") {
        return "Email address";
      }
      return params.rows === undefined ? "Text" : "Text, on several lines";
    case "onofftextbox":
      return `On or off, with ${
        params.type === "spinbox"
          ? number(option)
          : params.type === "textarea"
            ? "text on several lines"
            : "text"
      }`;
    case "callback":
    case "template":
      return `Its own control, saved as ${SAVED_AS[dataType] ?? dataType}`;
    default:
      throw new Error(`${option.id} has an unknown format: ${editFormat}`);
  }
}

/** @param {unknown} value */
const isOn = (value) => value === true || value === "1" || value === 1;

/** @param {unknown} value */
const isUnset = (value) =>
  value === "" ||
  value === false ||
  value === null ||
  (Array.isArray(value) && !value.length);

/** Defaults longer than this go in a block of their own. */
const MAX_INLINE_DEFAULT = 80;

/**
 * @param {Option} option
 * @returns {{ inline: Phrasing[], block?: string }} The default in words, or
 *   as JSON when it's too long to read in a line.
 */
export function defaultValue(option) {
  const { default: value, choices, params } = option;
  /** @param {string} text */
  const words = (text) => ({ inline: inline(text) });

  if (typeof value === "boolean") {
    return words(value ? "On" : "Off");
  }
  if (typeof value === "number") {
    return words(amount(option, String(value)));
  }
  if (typeof value === "string") {
    const choice = choices.find((c) => c.value === value);
    if (choice) {
      return words(choice.label);
    }
    if (value === "") {
      return words("Empty");
    }
    if (option.editFormat === "spinbox") {
      return words(amount(option, value));
    }
    const lines = value.split(/\s*\n\s*/u).filter(Boolean);
    return { inline: join(lines.map(code), ", ") };
  }
  if (typeof value !== "object" || value === null) {
    throw new Error(`${option.id} has an unknown default`);
  }

  if (choices.length) {
    const on = choices.filter(({ value: key }) =>
      isOn(/** @type {Record<string, unknown>} */ (value)[key]),
    );
    return words(on.map(({ label }) => label).join("; ") || "None");
  }

  const entries = Object.entries(value);
  const nested = entries.some(
    ([, v]) => typeof v === "object" && v !== null && !isUnset(v),
  );
  const json = JSON.stringify(value);
  if (nested && json.length > MAX_INLINE_DEFAULT) {
    return { inline: [], block: JSON.stringify(value, null, 2) };
  }

  const onOff = params.onoff ?? "enabled";
  const state = entries.find(([key]) => key === onOff);
  /** @type {import("./markdown.mjs").Inline[]} */
  const parts = state ? [isOn(state[1]) ? "On" : "Off"] : [];
  for (const [key, v] of entries) {
    if (key === onOff || isUnset(v)) {
      continue;
    }
    if (key === params.value && params.type === "spinbox") {
      parts.push(amount(option, String(v)));
      continue;
    }
    parts.push([
      code(key),
      ": ",
      code(typeof v === "string" ? v : JSON.stringify(v)),
    ]);
  }
  return parts.length ? { inline: join(parts, "; ") } : words("Empty");
}

/**
 * The group a page is for: the one its description names, as a page can hold
 * options that are in other groups as well.
 *
 * @param {Page} page
 * @param {Context} context
 * @returns {{ id: string, title: string } | undefined}
 */
export function pageGroup(page, context) {
  const { groupTitles = {} } = context.reference("option");
  for (const [id, title] of Object.entries(groupTitles)) {
    if (page.description.includes(`Setup > Options > ${title},`)) {
      return { id, title };
    }
  }
  return undefined;
}

/**
 * @param {Page} page
 * @param {Context} context
 * @returns {Block[]}
 */
export function renderOptions(page, context) {
  const {
    items,
    groupTitles = {},
    debugOnlyGroups = [],
  } = context.reference("option");
  const all = /** @type {Option[]} */ (items);
  const group = pageGroup(page, context)?.id;
  const covered = page.covers.map(
    (id) => /** @type {Option} */ (context.item(id)),
  );
  /** @param {Option} option */
  const order = (option) => option.displayOrder[group ?? option.groups[0]] ?? 0;
  /**
   * @param {Option} a
   * @param {Option} b
   */
  const inOrder = (a, b) =>
    order(a) - order(b) || a.nativeId.localeCompare(b.nativeId, "en");

  /** @type {Block[]} */
  const blocks = [];
  for (const option of [...covered].sort(inOrder)) {
    blocks.push(heading(2, option.title, option.nativeId));
    blocks.push(
      ...fromHtml(
        withoutBoardValues(option.description ?? ""),
        context.linkResolver(page),
      ),
    );

    const value = defaultValue(option);
    /** @type {import("./markdown.mjs").Inline[]} */
    const facts = [
      [strong("Option ID:"), " ", code(option.nativeId)],
      [strong("Type:"), " ", type(option)],
      [
        strong("Default:"),
        " ",
        ...(value.block === undefined ? value.inline : inline("see below")),
      ],
    ];
    if (option.groups.every((id) => debugOnlyGroups.includes(id))) {
      facts.push([
        strong("Shown:"),
        " only in ",
        link(relativeLink(page.path, DEBUG_MODE), "debug mode"),
      ]);
    } else if (option.advanced) {
      facts.push([
        strong("Shown:"),
        " only when ",
        link(relativeLink(page.path, ADVANCED), "advanced options"),
        " are shown",
      ]);
    }
    const others = option.groups.filter(
      (id) => id !== (group ?? option.groups[0]),
    );
    if (others.length) {
      facts.push([
        strong("Also in:"),
        " ",
        ...join(
          others.map((id) =>
            strong(`Setup > Options > ${groupTitles[id] ?? id}`),
          ),
          ", ",
        ),
      ]);
    }
    if (option.newSince2314) {
      facts.push(["This needs XenForo ", code(context.version), " or later."]);
    }
    const tasks = context.tasks(page, option.id);
    if (tasks.length) {
      facts.push([
        strong("Read more:"),
        " ",
        ...join(
          tasks.map((task) => context.linkTo(page, task)),
          ", ",
        ),
      ]);
    }
    blocks.push(list(facts));
    if (value.block !== undefined) {
      blocks.push(paragraph("The default is:"), fence("json", value.block));
    }
  }

  const elsewhere = all
    .filter(
      (option) =>
        group !== undefined &&
        option.groups.includes(group) &&
        !page.covers.includes(option.id),
    )
    .sort(inOrder);
  if (elsewhere.length) {
    blocks.push(
      heading(
        2,
        covered.length ? "Options in this group on other pages" : "Options",
        "other-options",
      ),
      paragraph(
        covered.length
          ? "XenForo also shows these options in this group:"
          : "The options in this group are also in other groups, and these links lead to them:",
      ),
      list(
        elsewhere.map((option) => {
          const home = context.home.get(option.id);
          if (!home) {
            throw new Error(`${option.id} has no page`);
          }
          return [
            link(
              `${relativeLink(page.path, home.path)}#${option.nativeId}`,
              option.title,
            ),
            ...inline(
              option.addOn === "XF" ? "" : ` (${addOnName(option.addOn)})`,
            ),
          ];
        }),
      ),
    );
  }

  return blocks;
}
