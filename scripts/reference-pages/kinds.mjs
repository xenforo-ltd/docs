// How each kind of item is shown: a table when its fields are short, a heading
// for each item when they aren't.
import path from "node:path";

import { addOnName, relativeLink, suits } from "./context.mjs";
import {
  code,
  fence,
  fromHtml,
  fromText,
  heading,
  inline,
  join,
  link,
  list,
  paragraph,
  strong,
  table,
} from "./markdown.mjs";
import { renderOptions } from "./options.mjs";
import { boardUrlPage } from "../plan-reference-pages.mjs";

/**
 * @typedef {import("./context.mjs").Context} Context
 * @typedef {import("./context.mjs").Page} Page
 * @typedef {import("./context.mjs").Item} Item
 * @typedef {import("./markdown.mjs").Block} Block
 * @typedef {import("./markdown.mjs").Inline} Inline
 * @typedef {import("./markdown.mjs").Phrasing} Phrasing
 */

/**
 * @typedef {(page: Page, context: Context) => Block[]} Render
 */

const ADMIN_PANEL = "docs/manual/running/system/admin-control-panel/index.md";
const DEBUG_MODE = "docs/devs/concepts/add-ons/debugging.md";

/**
 * The items a page covers. The caller names the fields its kind adds.
 *
 * @template {Item} T
 * @param {Page} page
 * @param {Context} context
 * @returns {T[]}
 */
const covered = (page, context) =>
  page.covers.map((id) => /** @type {T} */ (context.item(id)));

/**
 * @template T
 * @param {T[]} items
 * @param {(item: T) => string} key
 * @returns {Map<string, T[]>} In the order their first items come in.
 */
function groupBy(items, key) {
  /** @type {Map<string, T[]>} */
  const groups = new Map();
  for (const item of items) {
    groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);
  }
  return groups;
}

/**
 * @template {Item} T
 * @typedef {object} Column
 * @property {string} head
 * @property {(item: T) => Inline} cell
 * @property {boolean} [optional] Left out when no row has anything in it.
 */

/**
 * A table with a row for each item, and the columns every kind shares: the
 * version an item needs, and the task pages that use it.
 *
 * @template {Item} T
 * @param {Page} page
 * @param {Context} context
 * @param {T[]} items
 * @param {Column<T>[]} columns
 * @param {(item: T) => Page[]} [more] The pages to read about an item.
 * @returns {Block}
 */
function itemTable(
  page,
  context,
  items,
  columns,
  more = (item) => context.tasks(page, item.id, 2),
) {
  /** @type {Column<T>[]} */
  const shared = [
    {
      head: "Version",
      cell: (item) =>
        item.newSince2314
          ? ["This needs XenForo ", code(context.version), " or later."]
          : "",
      optional: true,
    },
    {
      head: "Read more",
      cell: (item) =>
        join(
          more(item).map((task) => context.linkTo(page, task)),
          ", ",
        ),
      optional: true,
    },
  ];
  const shown = [...columns, ...shared].filter(
    ({ cell, optional }) =>
      !optional || items.some((item) => inline(cell(item)).length),
  );
  return table(
    shown.map(({ head }) => head),
    items.map((item) => shown.map(({ cell }) => cell(item))),
  );
}

/**
 * What an item with a heading of its own shares with the others: the version
 * it needs, and the task pages that use it.
 *
 * @param {Page} page
 * @param {Context} context
 * @param {Item} item
 * @returns {Block[]}
 */
function itemNotes(page, context, item) {
  const tasks = context.tasks(page, item.id);
  return [
    ...(item.newSince2314
      ? [
          paragraph([
            "This needs XenForo ",
            code(context.version),
            " or later.",
          ]),
        ]
      : []),
    ...(tasks.length
      ? [
          paragraph([
            strong("Read more:"),
            " ",
            ...join(
              tasks.map((task) => context.linkTo(page, task)),
              ", ",
            ),
          ]),
        ]
      : []),
  ];
}

/**
 * @typedef {Item & {
 *   interfaceGroup: string,
 *   type: "flag" | "integer",
 *   displayOrder: number,
 * }} Permission
 */

/** @type {Render} */
function renderPermissions(page, context) {
  const { groupTitles = {} } = context.reference("permission");
  /** @type {Permission[]} */
  const items = covered(page, context);
  const groups = groupBy(items, (item) => item.interfaceGroup);

  return [...groups]
    .map(([id, members]) => ({ title: groupTitles[id] ?? id, members }))
    .sort((a, b) => a.title.localeCompare(b.title, "en"))
    .flatMap(({ title, members }) => [
      ...(groups.size > 1 ? [heading(2, title)] : []),
      itemTable(
        page,
        context,
        members.sort(
          (a, b) =>
            a.displayOrder - b.displayOrder ||
            a.nativeId.localeCompare(b.nativeId, "en"),
        ),
        [
          { head: "Permission", cell: (item) => item.title },
          {
            head: "Values",
            cell: (item) =>
              item.type === "integer"
                ? "Unlimited or a number"
                : "Yes, No or Never",
          },
          { head: "Permission ID", cell: (item) => code(item.nativeId) },
        ],
      ),
    ]);
}

/** @type {Render} */
function renderCriteria(page, context) {
  /** @type {Item[]} */
  const items = covered(page, context);
  return [
    { type: "user", title: "User criteria" },
    { type: "page", title: "Page criteria" },
  ].flatMap(({ type, title }) => {
    const members = items.filter((item) =>
      item.nativeId.startsWith(`${type}.`),
    );
    return members.length
      ? [
          heading(2, title),
          itemTable(page, context, members, [
            { head: "Criterion", cell: (item) => item.title },
            {
              head: "Rule",
              cell: (item) => code(item.nativeId.slice(type.length + 1)),
            },
          ]),
        ]
      : [];
  });
}

/** What XenForo's help page fills in from the reader's own board. */
const EXAMPLE_VALUES = /** @type {Record<string, string | undefined>} */ ({
  "{id}": "1",
  "{name}": "Username",
  "{url}": "https://www.example.com/image.png",
});

/** @type {Render} */
function renderBbCodes(page, context) {
  /**
   * @typedef {object} Help
   * @property {string} title
   * @property {string | null} description
   * @property {string | null} example
   */
  /** @type {(Item & Help & { moreHelp?: Help[] })[]} */
  const items = covered(page, context);
  // BB codes that share a help entry, such as [B] and [I], share a section
  const described = groupBy(
    items
      .filter((item) => item.description !== null)
      .flatMap((item) => [
        { item, help: /** @type {Help} */ (item), first: true },
        ...(item.moreHelp ?? []).map((help) => ({ item, help, first: false })),
      ]),
    ({ help }) => help.title,
  );
  const others = items.filter((item) => item.description === null);

  return [
    ...[...described].flatMap(([title, members]) => {
      const separator = title.indexOf(" - ");
      const own = members.map(({ item }) => item.nativeId.toUpperCase());
      const titled =
        separator === -1 ? [] : title.slice(0, separator).split(/, (?=\[)/u);
      const tags = [
        ...titled,
        ...own
          .filter(
            (tag) =>
              !titled.some((written) =>
                new RegExp(`^\\[${tag}\\b`, "u").test(written),
              ),
          )
          .map((tag) => `[${tag}]`),
      ];
      const [{ item, help, first }] = members;
      const { description, example } = help;
      return [
        heading(2, separator === -1 ? title : title.slice(separator + 3)),
        paragraph([
          strong(tags.length > 1 ? "BB codes:" : "BB code:"),
          " ",
          ...join(tags.map(code), ", "),
        ]),
        ...fromHtml(description ?? "", context.linkResolver(page)),
        ...(example
          ? [
              paragraph("For example:"),
              fence(
                "text",
                example.replaceAll(
                  /\{\w+\}/gu,
                  (name) => EXAMPLE_VALUES[name] ?? name,
                ),
              ),
            ]
          : []),
        ...(first ? itemNotes(page, context, item) : []),
      ];
    }),
    ...(others.length
      ? [
          heading(2, "Other BB codes"),
          paragraph(
            "XenForo also recognizes these BB codes, but its help page doesn't describe them:",
          ),
          list(others.map((item) => code(`[${item.nativeId.toUpperCase()}]`))),
        ]
      : []),
  ];
}

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** @param {string[]} words */
const sentence = (words) =>
  words.length > 1
    ? `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`
    : words[0];

/**
 * @typedef {object} RunRules
 * @property {"dom" | "dow"} day_type
 * @property {number[]} [dom] Days of the month, or -1 for every day.
 * @property {number[]} [dow] Days of the week from Sunday, or -1.
 * @property {number[]} hours From 0 to 23 in UTC, or -1 for every hour.
 * @property {number[]} minutes
 */

/**
 * @param {RunRules} rules
 * @returns {string} Such as `Every day at 14:20 UTC`.
 */
export function schedule({ day_type, dom, dow, hours, minutes }) {
  const days = (day_type === "dom" ? dom : dow) ?? [-1];
  const everyDay = days.includes(-1);
  const on = everyDay
    ? ""
    : day_type === "dow"
      ? sentence(days.map((day) => DAYS[day]))
      : `Day ${sentence(days.map(String))} of the month`;

  if (!hours.includes(-1)) {
    const times = hours.flatMap((hour) =>
      minutes.map((minute) =>
        [hour, minute].map((n) => String(n).padStart(2, "0")).join(":"),
      ),
    );
    return `${on || "Every day"} at ${sentence(times)} UTC`;
  }

  const [first] = minutes;
  const start =
    first === 0 ? "on the hour" : `at ${String(first)} minutes past the hour`;
  const gap = minutes.length > 1 ? minutes[1] - first : 60;
  const even =
    minutes.length * gap === 60 &&
    minutes.every((minute, index) => minute === first + index * gap);
  const often = !even
    ? `Every hour, at ${sentence(minutes.map(String))} minutes past`
    : gap === 60
      ? `Every hour, ${start}`
      : `Every ${String(gap)} minutes, starting ${start}`;
  return on
    ? `${on}: ${often.charAt(0).toLowerCase()}${often.slice(1)}`
    : often;
}

/** @type {Render} */
function renderCron(page, context) {
  /** @type {(Item & { active: boolean, runRules: RunRules })[]} */
  const items = covered(page, context);
  return [
    itemTable(page, context, items, [
      { head: "Cron entry", cell: (item) => item.title },
      {
        head: "When it runs",
        cell: (item) =>
          `${schedule(item.runRules)}${item.active ? "" : " (turned off by default)"}`,
      },
      { head: "Cron entry ID", cell: (item) => code(item.nativeId) },
    ]),
  ];
}

/**
 * @param {string} name What the items are called in the first column.
 * @param {string} id What their IDs are called.
 * @returns {Render} A table of names, descriptions and IDs.
 */
const renderDescribed = (name, id) => (page, context) => {
  /** @type {Item[]} */
  const items = covered(page, context);
  return [
    itemTable(page, context, items, [
      { head: name, cell: (item) => item.title },
      { head: "Description", cell: (item) => describe(item, page, context) },
      { head: id, cell: (item) => code(item.nativeId) },
    ]),
  ];
};

/**
 * @param {Item} item
 * @param {Page} page
 * @param {Context} context
 * @returns {Phrasing[]} The description as one run of text, for a table cell.
 */
const describe = (item, page, context) =>
  join(
    fromHtml(item.description ?? "", context.linkResolver(page)).map((block) =>
      block.type === "paragraph" ? block.children : [],
    ),
    " ",
  );

/**
 * @param {Item} item
 * @returns {Phrasing[]} What the item's comment in the source says.
 */
const notes = (item) =>
  fromText(
    (item.description ?? "").replace(/^@deprecated[\s-]*/u, "Deprecated: "),
  );

/**
 * @param {string} head
 * @returns {Render} A table of names and their arguments.
 */
const renderCallables = (head) => (page, context) => {
  /** @type {(Item & { arguments: string[] | null })[]} */
  const items = covered(page, context);
  return [
    ...(items.some((item) => item.arguments === null)
      ? [
          paragraph(
            "The template compiler handles some of these functions itself, so the arguments they take aren't listed. Their rows say so.",
          ),
        ]
      : []),
    itemTable(page, context, items, [
      { head, cell: (item) => code(item.nativeId) },
      {
        head: "Arguments",
        cell: (item) =>
          item.arguments === null
            ? "Handled by the template compiler"
            : item.arguments.length
              ? code(item.arguments.join(", "))
              : "None",
      },
      {
        head: "Notes",
        cell: notes,
        optional: true,
      },
    ]),
  ];
};

/** @type {Render} */
function renderTags(page, context) {
  /** @type {(Item & { requiredAttributes: string[], empty: boolean })[]} */
  const items = covered(page, context);
  return [
    paragraph(
      "The second column lists only the attributes a tag always needs. Most tags take others as well, and a few need one of several, so a blank cell doesn't mean a tag has no attributes.",
    ),
    itemTable(page, context, items, [
      { head: "Tag", cell: (item) => code(item.title) },
      {
        head: "Required attributes",
        cell: (item) => join(item.requiredAttributes.map(code), ", "),
      },
      {
        head: "Can have content",
        cell: (item) => (item.empty ? "No" : "Yes"),
      },
    ]),
  ];
}

/**
 * @typedef {object} CommandInput
 * @property {string} name Such as `--force` or `id`.
 * @property {"argument" | "option"} type
 * @property {string | null} shortcut
 * @property {"none" | "optional" | "required"} value
 * @property {boolean} multiple
 * @property {string | null} description
 * @property {string | null} default
 */

/**
 * @param {CommandInput} input
 * @returns {string} How it's written in a command.
 */
function usage({ name, type, value, multiple }) {
  if (type === "argument") {
    const written = `<${name}>${multiple ? "..." : ""}`;
    return value === "required" ? written : `[${written}]`;
  }
  return {
    none: name,
    optional: `${name}[=<value>]`,
    required: `${name}=<value>`,
  }[value];
}

/**
 * @param {CommandInput} input
 * @returns {Phrasing[]} Its default, unless the description says it.
 */
const defaultNote = ({ default: value, description }) =>
  value === null || /\bdefault\b/iu.test(description ?? "")
    ? []
    : inline([" (default: ", code(value), ")"]);

/** What the options that XenForo doesn't describe do. */
const OPTION_NOTES = /** @type {Record<string, string | undefined>} */ ({
  "--resume":
    "Resume an existing pending job instead of starting a new one. Without this flag, running the command again starts from the beginning.",
});

/** @type {Render} */
function renderCommands(page, context) {
  /** @type {(Item & { options: CommandInput[] })[]} */
  const items = covered(page, context);
  return items.flatMap((item) => {
    const args = item.options.filter(({ type }) => type === "argument");
    const options = item.options.filter(({ type }) => type === "option");
    return [
      heading(2, code(item.nativeId), item.nativeId.replaceAll(":", "-")),
      ...(item.description === null
        ? []
        : [paragraph(fromText(item.description))]),
      fence(
        "bash",
        [
          "php cmd.php",
          item.nativeId,
          ...(options.length ? ["[options]"] : []),
          ...args.map(usage),
        ].join(" "),
      ),
      ...(item.options.length
        ? [
            table(
              [
                args.length && options.length
                  ? "Argument or option"
                  : args.length
                    ? "Argument"
                    : "Option",
                "Description",
              ],
              [...args, ...options].map((input) => [
                join(
                  [input.shortcut, usage(input)]
                    .filter((name) => name !== null)
                    .map(code),
                  ", ",
                ),
                [
                  ...fromText(
                    input.description ?? OPTION_NOTES[input.name] ?? "",
                  ),
                  ...defaultNote(input),
                  ...inline(
                    input.multiple && input.type === "option"
                      ? " (can be used more than once)"
                      : "",
                  ),
                ],
              ]),
            ),
          ]
        : []),
      ...itemNotes(page, context, item),
    ];
  });
}

/** Where XenForo's description of an event differs from how it fires it. */
const EVENT_CORRECTIONS =
  /** @type {Record<string, { byReference?: string[], hint?: string } | undefined>} */ ({
    app_api_validate_request: { byReference: ["$result", "$error", "$code"] },
    mounted_file_write: {
      hint: "The type of file written to, such as data or internal-data.",
    },
  });

/** @type {Render} */
function renderCodeEvents(page, context) {
  /**
   * @type {(Item & {
   *   hint: string | null,
   *   arguments: { name: string, type: string, description: string | null }[],
   * })[]}
   */
  const items = covered(page, context);
  return items.flatMap((item) => {
    const correction = EVENT_CORRECTIONS[item.nativeId];
    const hint = item.hint ?? correction?.hint;
    return [
      heading(2, code(item.nativeId)),
      // One description repeats its arguments, which are in the table
      ...fromHtml(
        (item.description ?? "").replace(/<p>Callback signature:[\s\S]*/u, ""),
        context.linkResolver(page),
      ),
      ...(hint
        ? [paragraph([strong("Event hint:"), " ", ...fromText(hint)])]
        : []),
      ...(item.arguments.length
        ? [
            table(
              ["Argument", "Type", "Description"],
              item.arguments.map((argument) => [
                code(
                  correction?.byReference?.includes(argument.name)
                    ? `&${argument.name}`
                    : argument.name,
                ),
                argument.type ? code(argument.type) : "",
                join(
                  fromHtml(
                    argument.description ?? "",
                    context.linkResolver(page),
                  ).map((block) =>
                    block.type === "paragraph" ? block.children : [],
                  ),
                  " ",
                ),
              ]),
            ),
          ]
        : []),
      ...itemNotes(page, context, item),
    ];
  });
}

/** @type {Render} */
function renderColumnTypes(page, context) {
  /** @type {(Item & { value: number })[]} */
  const items = covered(page, context);
  return [
    itemTable(page, context, items, [
      { head: "Type", cell: (item) => code(`self::${item.nativeId}`) },
      { head: "Value", cell: (item) => code(String(item.value)) },
      { head: "Notes", cell: notes, optional: true },
    ]),
  ];
}

/** Tags for forms: more of them than a reader can use in one cell. */
const MANY_PARENTS = 10;

/**
 * The tags that aren't in the tables of tags, as they only work inside
 * others.
 *
 * @param {Context} context
 * @returns {Block[]}
 */
export function renderNestedTags(context) {
  const { nestedTags = [] } = context.reference("template-tag");
  /** @param {string[]} parents */
  const where = (parents) => {
    const common = parents.filter(
      (name) => parents.includes(`${name}row`) || name.endsWith("row"),
    );
    if (parents.length <= MANY_PARENTS) {
      return join(parents.map(code), ", ");
    }
    const others = parents.filter(
      (name) => name === "xf:datarow" || !common.includes(name),
    );
    return inline([
      "The tags for form inputs, such as ",
      code("xf:textbox"),
      " and ",
      code("xf:textboxrow"),
      ...others.flatMap((name) => ["; ", code(name)]),
    ]);
  };

  return [
    heading(2, "Tags that go inside other tags", "nested-tags"),
    paragraph(
      "These tags only work inside the tags in the second column, so the pages above don't list them.",
    ),
    table(
      ["Tag", "Goes inside"],
      nestedTags.map(({ name, parents }) => [code(name), where(parents)]),
    ),
  ];
}

/**
 * @typedef {Item & {
 *   parent: string | null,
 *   path: string[],
 *   link: string | null,
 *   debugOnly: boolean,
 * }} Navigation
 */

/** @param {Navigation} item */
const menuPath = (item) => item.path.join(" > ");

/**
 * Whether an item belongs in this page's part of the documentation.
 *
 * @param {Page} page
 * @param {Context} context
 * @param {Item} item
 */
const isFor = (page, context, item) =>
  context.forDevelopers.has(item.id) === page.path.startsWith("docs/devs/");

/**
 * Every entry of the menu, including those that other pages cover: a row for
 * the entries straight under each menu, then one for each of its sections.
 *
 * @type {Render}
 */
function renderNavigation(page, context) {
  const all = /** @type {Navigation[]} */ (
    context.reference("acp-navigation").items
  ).filter((item) => isFor(page, context, item));

  /**
   * @param {Navigation} item
   * @param {string} text
   * @returns {Inline}
   */
  const linked = (item, text) => {
    const home = context.home.get(item.id);
    return home && home !== page
      ? link(relativeLink(page.path, home.path), text)
      : text;
  };
  /** @param {Navigation} item */
  const childrenOf = (item) =>
    all.filter((child) => child.parent === item.nativeId);
  const sections = all
    .filter((item) => item.parent === null || childrenOf(item).length)
    .sort((a, b) => menuPath(a).localeCompare(menuPath(b), "en"));

  return [
    table(
      ["Section", "Pages in it"],
      sections.map((section) => [
        strong(linked(section, menuPath(section))),
        join(
          childrenOf(section)
            .filter((child) => !sections.includes(child))
            .map((child) => [
              ...inline(linked(child, child.title)),
              ...inline(
                child.addOn === "XF" || child.addOn === section.addOn
                  ? ""
                  : ` (${addOnName(child.addOn)})`,
              ),
              ...(child.debugOnly
                ? inline([
                    " (only in ",
                    link(relativeLink(page.path, DEBUG_MODE), "debug mode"),
                    ")",
                  ])
                : []),
            ]),
          ", ",
        ),
      ]),
    ),
  ];
}

/**
 * The URLs a route matches, written with placeholders. `:int<id,title>` is
 * `<title>.<id>`, and `:str_int<name,id,title>` is that or the name.
 *
 * @param {string} nativeId Such as `public:threads`.
 * @param {string | null} format
 * @returns {string[]}
 */
export function routeUrls(nativeId, format) {
  const [area, name] = nativeId.split(":");
  const [prefix] = name.split("/");
  const start = `${area === "admin" ? "admin.php?" : ""}${prefix}/`;
  const path = (format ?? "").replace(/:page\b/u, "");

  /** @type {string[]} */
  let urls = [""];
  let end = 0;
  for (const match of path.matchAll(/:\+?([a-z_]+)<([^>]+)>/gu)) {
    const names = match[2].split(",").map((part) => part.trim());
    /** @type {string[]} */
    let written;
    if (match[1] === "int" && names.length > 1) {
      written = [`<${names[1]}>.<${names[0]}>`];
    } else if (match[1] === "str_int" && names.length > 2) {
      written = [`<${names[0]}>`, `<${names[2]}>.<${names[1]}>`];
    } else if (names.length === 1) {
      written = [`<${names[0]}>`];
    } else {
      throw new Error(`Unknown route format: ${path}`);
    }
    const before = path.slice(end, match.index);
    urls = urls.flatMap((url) => written.map((part) => url + before + part));
    end = match.index + match[0].length;
  }
  return urls.map((url) => start + url + path.slice(end));
}

/** The menus of the admin pages that no menu entry leads to. */
const MENU_OF_ROUTE = /** @type {Record<string, string>} */ ({
  categories: "Forums",
  "link-forums": "Forums",
  pages: "Forums",
  "search-forums": "Forums",
  "smilie-categories": "Content",
});

const NO_MENU = "Other pages";

/**
 * @param {Item} route One of the admin control panel's.
 * @param {Context} context
 * @returns {string} The menu its pages are in.
 */
function menuOf(route, context) {
  const name = route.nativeId.slice("admin:".length);
  const [prefix] = name.split("/");
  if (Object.hasOwn(MENU_OF_ROUTE, prefix)) {
    return MENU_OF_ROUTE[prefix];
  }
  /**
   * @param {string} longer
   * @param {string} shorter
   */
  const isWithin = (longer, shorter) =>
    longer === shorter || longer.startsWith(`${shorter}/`);
  const entries = /** @type {Navigation[]} */ (
    context.reference("acp-navigation").items
  )
    .map((entry) => ({ entry, link: (entry.link ?? "").replace(/\/$/u, "") }))
    .filter(({ link }) => link)
    .sort((a, b) => b.link.length - a.link.length);
  const match =
    entries.find(({ link }) => isWithin(name, link)) ??
    entries.find(({ link }) => isWithin(link, name));
  return match?.entry.path[0] ?? NO_MENU;
}

/**
 * @param {Item} route
 * @param {Context} context
 * @returns {Page[]} The page about the menu entry that leads to the route.
 */
function entryPage(route, context) {
  const entry = /** @type {Navigation[]} */ (
    context.reference("acp-navigation").items
  ).find(({ link }) => link && route.nativeId === `admin:${link}`);
  const home = entry && context.home.get(entry.id);
  // Whole menus are on the page about the control panel, which says little here
  return home && home.path !== ADMIN_PANEL ? [home] : [];
}

/**
 * @param {Page} page
 * @param {Context} context
 * @returns {Item[]} Every route of the part of the board the page is about,
 *   including those that other pages cover.
 */
export function routesOf(page, context) {
  const own = path.posix.basename(page.path, ".md");
  return context
    .reference("route")
    .items.filter(
      (item) =>
        /^(?:admin|public):/u.test(item.nativeId) &&
        isFor(page, context, item) &&
        (own === "routes" ||
          own === "board-urls" ||
          boardUrlPage(item.id) === own),
    );
}

/** @type {Render} */
function renderRoutes(page, context) {
  const items = /** @type {(Item & { format: string | null })[]} */ (
    routesOf(page, context)
  );
  const isAdmin = items.every((item) => item.nativeId.startsWith("admin:"));
  const groups = groupBy(items, (item) =>
    isAdmin && !page.path.startsWith("docs/devs/")
      ? menuOf(item, context)
      : item.addOn === "XF"
        ? "XenForo"
        : addOnName(item.addOn),
  );
  const order = [...groups.keys()].sort(
    (a, b) =>
      Number(a === NO_MENU) - Number(b === NO_MENU) ||
      (isAdmin ? a.localeCompare(b, "en") : 0),
  );

  return order.flatMap((title) => [
    ...(groups.size > 1 ? [heading(2, title)] : []),
    itemTable(
      page,
      context,
      groups.get(title) ?? [],
      [
        { head: "Route", cell: (item) => code(item.title) },
        {
          head: "URL",
          cell: (item) =>
            join(routeUrls(item.nativeId, item.format).map(code), " or "),
        },
      ],
      (item) => {
        const home = context.home.get(item.id);
        if (home && home !== page && suits(page, home)) {
          return [home];
        }
        const tasks = context.tasks(page, item.id, 2);
        return tasks.length ? tasks : entryPage(item, context);
      },
    ),
  ]);
}

/** @type {Record<string, Render>} */
export const RENDERERS = {
  "acp-navigation": renderNavigation,
  "bb-code": renderBbCodes,
  cli: renderCommands,
  "code-event": renderCodeEvents,
  criteria: renderCriteria,
  cron: renderCron,
  "entity-column-type": renderColumnTypes,
  option: renderOptions,
  permission: renderPermissions,
  route: renderRoutes,
  "style-property": renderDescribed("Group", "Group ID"),
  "template-filter": renderCallables("Filter"),
  "template-function": renderCallables("Function"),
  "template-tag": renderTags,
  widget: renderDescribed("Widget", "Definition ID"),
};
