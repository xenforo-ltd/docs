// The options pages: what each option controls, its type and its default.
import { addOnName, relativeLink } from "./context.mjs";
import {
  code,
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
 *   form?: import("../generate-reference/option-form.mjs").Part[],
 *   editable?: boolean,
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

/** Words that point at something on the screen, and what says the same here. */
const SCREEN_WORDS = {
  "Use the textbox above to specify a format.":
    "You can enter a format for the title.",
  "with the artwork sets above": "with one of the artwork sets",
  "from the list above": "from the list",
  "List them above.": "List those templates here.",
};

/**
 * @param {string} html
 * @returns {string} The description without the sentences about this board,
 *   and without references to the screen it's from.
 */
export const forThePage = (html) =>
  Object.entries(SCREEN_WORDS)
    .reduce((text, [from, to]) => text.replace(from, to), html)
    .replaceAll(
      new RegExp(
        String.raw`[^.<>]*(?:<b>)?\{(?:${BOARD_VALUES.join("|")})\}(?:</b>)?[^.<>]*\.?`,
        "gu",
      ),
      "",
    )
    .trim();

/** Units that only the description of an option mentions. */
const UNITS = /** @type {Record<string, string>} */ ({
  attachmentMaxFileSize: "KB",
  discussionRssContentLength: "Characters",
  imageLinkProxyLogLength: "Days",
  imageLinkProxyReferrer: "Days",
  messageMaxLength: "Characters",
  oEmbedLogLength: "Days",
  oEmbedRequestReferrer: "Days",
  profilePostMaxLength: "Characters",
  searchMinWordLength: "Characters",
  sharedIpsCheckLimit: "Days",
  xfmgMaxDescriptionLength: "Characters",
  xfmgMaxTitleLength: "Characters",
  xfmgMediaIndexLimit: "Days",
  xfrmMinimumReviewLength: "Characters",
  xfrmUpdateMaxLength: "Characters",
});

/**
 * @param {string} units As they're on the screen, such as `Days`.
 * @param {boolean} [one] Whether there's one of them.
 * @returns {string} Such as `days`, or an empty string.
 */
function unitName(units, one = false) {
  if (units === "KB" || units === "%") {
    return units;
  }
  return one ? units.toLowerCase().replace(/s$/u, "") : units.toLowerCase();
}

/** @param {Option} option */
const unitsOf = ({ nativeId, params }) =>
  params.units ?? (Object.hasOwn(UNITS, nativeId) ? UNITS[nativeId] : "");

/**
 * @param {string} units
 * @param {string} value
 * @returns {string} Such as `30 days` or `50%`.
 */
function amount(units, value) {
  const name = unitName(units, value === "1");
  return name === "%" ? `${value}%` : [value, name].filter(Boolean).join(" ");
}

/**
 * @param {Option} option
 * @returns {string} Such as `a whole number from 1 to 100, in days`.
 */
function number(option) {
  const { params, dataType } = option;
  // XenForo raises a number that's too low for the type it's stored as
  const least =
    dataType === "positive_integer"
      ? "1"
      : dataType === "unsigned_integer"
        ? "0"
        : undefined;
  const min =
    params.min === undefined || Number(params.min) < Number(least)
      ? least
      : params.min;
  const range =
    min !== undefined && params.max !== undefined
      ? ` from ${min} to ${params.max}`
      : min !== undefined
        ? `, ${min} or more`
        : params.max !== undefined
          ? `, up to ${params.max}`
          : "";
  const name = unitName(unitsOf(option));
  return `a whole number${range}${name && `, ${name === "%" ? "as a percentage" : `in ${name}`}`}`;
}

const NOTHING_CHOSEN = "None";

/**
 * The options XenForo draws with code, from what's on the reader's board, so
 * no template has their labels.
 *
 * @type {Record<string, { type: string, default?: string | Phrasing[] | { id: string } }>}
 */
const FROM_THE_BOARD = {
  acpSearchExclude: {
    type: "Any of the types of content the quick search can find",
    default: "All of them",
  },
  addBanUserGroup: { type: "One of your user groups", default: NOTHING_CHOSEN },
  boardUrl: { type: "Web address" },
  censorWords: {
    type: "Any number of words or phrases, each with an optional replacement",
  },
  defaultEmailStyleId: {
    type: "One of your styles",
    default: "Use default style",
  },
  defaultLanguageId: {
    type: "One of your languages",
    default: { id: "language" },
  },
  defaultStyleId: { type: "One of your styles", default: { id: "style" } },
  // The setup form has these four; the option's own template shows the result
  emailTransport: {
    type: "One of: PHP built-in mail system; SMTP; Google OAuth; Microsoft OAuth. Select Change to choose",
    default: "PHP built-in mail system",
  },
  guestTimeZone: {
    type: "One of the time zones",
    default: "(UTC) Dublin, Edinburgh, Lisbon, London",
  },
  import_vb_table: {
    type: "One of the tables in your database",
    default: inline([
      code("import_table_name"),
      ", a placeholder that isn't a real table. The list shows None until you select one.",
    ]),
  },
  reportIntoForumId: { type: "One of your forums", default: NOTHING_CHOSEN },
  rootBreadcrumb: {
    type: "One of the top-level entries in your public navigation",
    default: "Home",
  },
  sitemapExclude: {
    type: "Any of the types of content a sitemap can include",
    default: "All of them",
  },
  xfmgOverrideStyle: {
    type: "One of your styles",
    default: NOTHING_CHOSEN,
  },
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

  if (option.editable === false) {
    return "Can't be changed in the list of options";
  }
  if (Object.hasOwn(FROM_THE_BOARD, option.nativeId)) {
    return FROM_THE_BOARD[option.nativeId].type;
  }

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
      return ownControl(option);
    default:
      throw new Error(`${option.id} has an unknown format: ${editFormat}`);
  }
}

/**
 * @param {Option} option One with a control of its own.
 * @returns {string}
 */
function ownControl(option) {
  if (option.nativeId === "attachmentMaxFileSize") {
    return capitalize(number(option));
  }
  const { form = [] } = option;
  const first = form.at(0);
  const rest = form.slice(1);
  if (!first) {
    throw new Error(`${option.id} has no labels for its control`);
  }
  const others = rest.some(({ within }) => !within.length);
  if (first.type === "value" || first.label || others) {
    return "Several settings";
  }
  return first.type === "choice"
    ? `One of: ${(first.choices ?? []).map(({ label }) => label).join("; ")}`
    : rest.length
      ? "On or off, with more settings"
      : "On or off";
}

/** @param {unknown} value */
const isOn = (value) => value === true || value === "1" || value === 1;

/** @param {unknown} value */
const isUnset = (value) =>
  value === "" ||
  value === false ||
  value === null ||
  (Array.isArray(value) && !value.length);

/** Defaults with more parts than this go in a list of their own. */
const MAX_INLINE_PARTS = 3;

/** What a part that has nothing in it is shown as. */
const EMPTY = "Empty";

/** @typedef {import("./markdown.mjs").Inline} Inline */

/**
 * The default in words, a part for each setting in it. Only what a reader
 * sees on the option's own form is named, never a stored key.
 *
 * @param {Option} option
 * @returns {Inline[]} Empty when no part of it can be named.
 */
export function defaultParts(option) {
  const { default: value, choices, params, form, nativeId } = option;

  if (Object.hasOwn(FROM_THE_BOARD, nativeId)) {
    const known = FROM_THE_BOARD[nativeId].default;
    if (typeof known === "string" || Array.isArray(known)) {
      return [known];
    }
    if (known) {
      return [[`The ${known.id} with the ID `, code(String(value))]];
    }
  }
  if (form) {
    return formParts(option, form);
  }
  if (typeof value === "boolean") {
    return [value ? "On" : "Off"];
  }
  if (typeof value === "number") {
    return [amount(unitsOf(option), String(value))];
  }
  if (typeof value === "string") {
    const choice = choices.find((c) => c.value === value);
    if (choice) {
      return [choice.label];
    }
    if (value === "") {
      return [EMPTY];
    }
    if (option.editFormat === "spinbox") {
      return [amount(unitsOf(option), value)];
    }
    return [
      join(
        value
          .split(/\s*\n\s*/u)
          .filter(Boolean)
          .map(code),
        ", ",
      ),
    ];
  }
  if (typeof value !== "object" || value === null) {
    throw new Error(`${option.id} has an unknown default`);
  }
  const values = /** @type {Record<string, unknown>} */ (value);

  if (choices.length) {
    const on = choices.filter(({ value: key }) => isOn(values[key]));
    return [on.map(({ label }) => label).join("; ") || "None"];
  }
  if (option.editable === false) {
    return "enabled" in values ? [isOn(values.enabled) ? "On" : "Off"] : [];
  }
  if (params.onoff !== undefined && params.value !== undefined) {
    const state = isOn(values[params.onoff]) ? "On" : "Off";
    const inner = values[params.value];
    return isUnset(inner)
      ? [state]
      : [
          state,
          params.type === "spinbox"
            ? amount(unitsOf(option), String(inner))
            : code(String(inner)),
        ];
  }
  if (isUnset(value)) {
    return [EMPTY];
  }
  throw new Error(`${option.id} has a default with no labels`);
}

/**
 * @param {Option} option
 * @param {import("../generate-reference/option-form.mjs").Part[]} form
 * @returns {Inline[]}
 */
function formParts(option, form) {
  /** @param {string} key */
  const valueOf = (key) =>
    key && typeof option.default === "object"
      ? /** @type {Record<string, unknown> | null} */ (option.default)?.[key]
      : option.default;
  /** @param {string} key */
  const stored = (key) => {
    const value = valueOf(key);
    return typeof value === "string" || typeof value === "number"
      ? String(value)
      : isOn(value)
        ? "1"
        : "";
  };
  const shown = form.filter(({ within }) =>
    within.every(({ key, value }) =>
      value === undefined ? isOn(valueOf(key)) : stored(key) === value,
    ),
  );

  const filled = shown.some(
    ({ key, type }) => type !== "value" || stored(key) !== "",
  );
  if (!filled) {
    return [EMPTY];
  }
  return shown.flatMap(({ key, type, label, units, choices = [] }) => {
    const value = stored(key);
    /** @type {Inline} */
    let words;
    if (type === "switch") {
      words = isOn(valueOf(key)) ? "On" : "Off";
    } else if (type === "choice") {
      const choice = choices.find((c) => c.value === value);
      if (!choice) {
        throw new Error(`${option.id} has no choice ${value} for ${key}`);
      }
      words = choice.label;
    } else if (value === "") {
      if (!label) {
        return [];
      }
      words = EMPTY;
    } else {
      words = /^\d+$/u.test(value) ? amount(units, value) : code(value);
    }
    return [label ? [`${label}: `, ...inline(words)] : words];
  });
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
 * @param {Option} option
 * @param {string[]} debugOnlyGroups
 * @param {Page} page
 * @returns {Inline[]} What must be on for the option to be in the list.
 */
function shownWhen(option, debugOnlyGroups, page) {
  const debug = link(relativeLink(page.path, DEBUG_MODE), "debug mode");
  const advanced = link(relativeLink(page.path, ADVANCED), "advanced options");
  const inDebugMode = option.groups.every((id) => debugOnlyGroups.includes(id));
  // Enhanced Search has a page of its own for its settings
  const start =
    option.addOn === "XFES"
      ? [strong("Shown in Setup > Options:"), " only "]
      : [strong("Shown:"), " only "];

  if (inDebugMode && option.advanced) {
    return [[...start, "in ", debug, ", when ", advanced, " are shown"]];
  }
  if (inDebugMode) {
    return [[...start, "in ", debug]];
  }
  return option.advanced ? [[...start, "when ", advanced, " are shown"]] : [];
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
        forThePage(option.description ?? ""),
        context.linkResolver(page),
      ),
    );

    const parts = defaultParts(option);
    const long = parts.length > MAX_INLINE_PARTS;
    /** @type {import("./markdown.mjs").Inline[]} */
    const facts = [
      [strong("Option ID:"), " ", code(option.nativeId)],
      [strong("Type:"), " ", type(option)],
      ...(parts.length
        ? [
            [
              strong("Default:"),
              " ",
              ...(long ? inline("see below") : join(parts, "; ")),
            ],
          ]
        : []),
      ...shownWhen(option, debugOnlyGroups, page),
    ];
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
    if (long) {
      blocks.push(paragraph("The default is:"), list(parts));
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
