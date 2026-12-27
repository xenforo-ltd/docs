// The parts of a new reference page around the generated list: the opening
// paragraph and the related pages. They're written once, then edited by hand.
import path from "node:path";

import { addOnName, relativeLink } from "./context.mjs";
import { list, stringify } from "./markdown.mjs";
import { pageGroup } from "./options.mjs";

/**
 * @typedef {import("./context.mjs").Context} Context
 * @typedef {import("./context.mjs").Page} Page
 */

const ADMIN_PANEL = "docs/manual/running/system/admin-control-panel/index.md";
const CONFIG_SETTINGS = "docs/devs/guides/development-tools/config-settings.md";
const DESIGNER_MODE =
  "docs/manual/running/appearance/styles/edit-a-style-as-files.md";
const COMMAND_LINE =
  "docs/manual/installing/command-line/use-the-command-line.md";
const DEVELOPMENT_MODE = "docs/devs/concepts/add-ons/development-mode.md";
const DEVELOPMENT_PAGES = "docs/devs/reference/admin-control-panel-pages.md";
const DEVELOPMENT_ROUTES = "docs/devs/reference/routes.md";
const FRIENDLY_URLS = "docs/manual/installing/server/set-up-friendly-urls.md";
const NODE_PERMISSIONS =
  "docs/manual/running/members/groups-and-permissions/set-node-permissions.md";
const PERMISSION_VALUES =
  "docs/manual/concepts/groups-and-permissions/permission-values.md";
const TEMPLATE_SYNTAX =
  "docs/manual/concepts/styles-and-languages/template-syntax.md";

/**
 * The pages that explain each kind of item, the most useful first.
 *
 * @type {Record<string, string[]>}
 */
const CONCEPTS = {
  "acp-navigation": [ADMIN_PANEL],
  "bb-code": ["docs/manual/concepts/content/bb-code.md"],
  cli: [COMMAND_LINE],
  "code-event": [
    "docs/devs/concepts/architecture/code-events.md",
    "docs/devs/guides/extending/listen-to-a-code-event.md",
  ],
  criteria: ["docs/manual/concepts/board/criteria.md"],
  cron: ["docs/manual/concepts/system/cron-entries.md"],
  "entity-column-type": [
    "docs/devs/concepts/data/entities-finders-repositories.md",
  ],
  option: [
    "docs/manual/concepts/board/options.md",
    "docs/manual/running/system/admin-control-panel/change-an-option.md",
  ],
  permission: [
    "docs/manual/concepts/groups-and-permissions/permissions.md",
    PERMISSION_VALUES,
  ],
  route: [FRIENDLY_URLS],
  "style-property": [
    "docs/manual/concepts/styles-and-languages/style-properties.md",
  ],
  "template-filter": [TEMPLATE_SYNTAX],
  "template-function": [TEMPLATE_SYNTAX],
  "template-tag": [TEMPLATE_SYNTAX],
  widget: ["docs/manual/concepts/board/widgets.md"],
};

/** More to read on pages whose kind doesn't say enough. */
const PAGE_CONCEPTS = [
  {
    test: /^docs\/manual\/reference\/commands\/xf-designer\.md$/u,
    pages: [DESIGNER_MODE, CONFIG_SETTINGS],
  },
  {
    test: /^docs\/devs\/reference\/commands\/xf-dev\//u,
    pages: [DEVELOPMENT_MODE],
  },
  {
    test: /^docs\/devs\/reference\/commands\/xf-make\.md$/u,
    pages: [
      "docs/devs/guides/development-tools/generate-code-with-xf-make.md",
      DEVELOPMENT_MODE,
    ],
  },
  {
    test: /^docs\/devs\/reference\/(?:admin-control-panel-pages|routes)\.md$/u,
    pages: [DEVELOPMENT_MODE],
  },
  {
    test: /\/media-gallery\/reference\/permissions\//u,
    pages: [
      "docs/manual/official-add-ons/media-gallery/concepts/permissions.md",
    ],
  },
  {
    test: /\/resource-manager\/reference\/permissions\.md$/u,
    pages: [
      "docs/manual/official-add-ons/resource-manager/concepts/permissions.md",
    ],
  },
];

/** Related pages listed at most. */
const MAX_RELATED = 8;

/**
 * The kind of item a page lists, or `undefined` on a landing page.
 *
 * @param {Page} page
 * @returns {string | undefined}
 */
export function pageKind(page) {
  if (isLanding(page)) {
    return undefined;
  }
  if (!page.covers.length) {
    // An options group whose options are all on other pages
    return "option";
  }
  const kinds = new Set(page.covers.map((id) => id.split(":")[0]));
  if (kinds.size !== 1) {
    throw new Error(`${page.path} lists more than one kind of item`);
  }
  return [...kinds][0];
}

/** @param {Page} page */
export const isLanding = (page) => page.path.endsWith("/index.md");

/**
 * The pages a landing page leads to: those in its folder, and the landing
 * pages of the folders in it.
 *
 * @param {Page} page
 * @param {Context} context
 * @returns {Page[]} In plan order.
 */
export function childPages(page, context) {
  const folder = path.posix.dirname(page.path);
  return context.pages.filter((other) => {
    if (other === page) {
      return false;
    }
    const parent = path.posix.dirname(other.path);
    return (
      parent === folder ||
      (isLanding(other) && path.posix.dirname(parent) === folder)
    );
  });
}

/** @type {Record<string, (link: (to: string, text: string) => string) => string>} */
const LANDING_INTROS = {
  "docs/manual/reference/index.md": (link) =>
    `These pages list the parts XenForo comes with, for anyone who runs, styles or extends a board. Use them to look up an exact name, ID or default. To learn how to do something, start with ${link("docs/manual/running/index.md", "Running your board")} instead.`,
  "docs/manual/reference/options/index.md": (link) =>
    `${link("docs/manual/concepts/board/options.md", "Options")} are the settings that change how your whole board works. Administrators find them in the admin control panel at **Setup > Options**, where they're sorted into groups. Each page here lists one group, with what each option controls, its type and its default.`,
  "docs/manual/reference/permissions/index.md": (link) =>
    `${link("docs/manual/concepts/groups-and-permissions/permissions.md", "Permissions")} decide what each member and moderator can do. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**, where they're sorted into groups. Each page here lists one group, with the exact name and ID of each permission.`,
  "docs/manual/reference/templates/index.md": (link) =>
    `Templates produce the HTML of every page on a board. These pages list what you can use in one, for anyone who edits templates at **Appearance > Styles & templates > Templates** in the admin control panel or in an add-on. ${link(TEMPLATE_SYNTAX, "Template syntax")} explains how the parts fit together.`,
  "docs/manual/reference/templates/functions/index.md": (link) =>
    `Template functions work out a value inside a template, such as \`{{ count($items) }}\`. These pages list every function XenForo includes, in alphabetical order, for anyone who edits templates. ${link(TEMPLATE_SYNTAX, "Template syntax")} explains where you can use them.`,
  "docs/manual/reference/templates/tags/index.md": (link) =>
    `Template tags, such as \`<xf:if>\` and \`<xf:avatar>\`, add logic and ready-made parts of a page to a template. These pages list the tags XenForo includes, in alphabetical order, for anyone who edits templates. The tags that only work inside another tag, such as \`<xf:else>\`, are in a list of their own after the links. ${link(TEMPLATE_SYNTAX, "Template syntax")} explains how they work.`,
  "docs/manual/reference/commands/index.md": (link) =>
    `${SERVER_PAGE}XenForo includes commands you run on your server from the folder XenForo is installed in, with \`php cmd.php\`. They're for administrators who have shell access. These pages list the commands for running a board. ${link(COMMAND_LINE, "Use the command line tools")} explains how to run one, and ${link("docs/devs/reference/commands/index.md", "Development commands")} lists those for building add-ons.`,
  "docs/manual/reference/board-urls/index.md": (link) =>
    `XenForo matches each URL on your board to a route, such as \`threads\` or \`members\`. These pages list the routes and the URLs they match, for administrators who write route filters, menu links or redirects. ${link(FRIENDLY_URLS, "Set up friendly URLs")} explains why your URLs might start with \`index.php?\`.`,
  "docs/devs/reference/index.md": (link) =>
    `These pages list the parts of XenForo that add-on developers use, with their exact names. For template functions, options and the other parts that administrators use too, see the ${link("docs/manual/reference/index.md", "manual's reference")}.`,
  "docs/devs/reference/code-events/index.md": (link) =>
    `XenForo fires a ${link("docs/devs/concepts/architecture/code-events.md", "code event")} at set points while it runs, so that an add-on can run its own code there. These pages list every event, with its arguments and its event hint. In the admin control panel, developers find them at **Development > Execution manipulation > Code events** when development mode is on.`,
  "docs/devs/reference/commands/index.md": (link) =>
    `These are the commands for building add-ons. You run them on a development board from the folder XenForo is installed in, with \`php cmd.php\`. ${link(COMMAND_LINE, "Use the command line tools")} explains how to run one, and ${link("docs/manual/reference/commands/index.md", "Command line commands")} lists those for running a board.`,
  "docs/devs/reference/commands/xf-dev/index.md": (link) =>
    `The \`xf-dev\` commands work with development output: the files in an add-on's \`_output\` folder that hold its templates, phrases, options and other data. They also check code and rebuild XenForo's own data while you develop. Most run only when ${link(DEVELOPMENT_MODE, "development mode")} is on.`,
};

/** @param {string} example */
const adminRoutes = (example) =>
  `Replace each part in angle brackets with the value it names, such as the ID of an item. To open the form for one item, add an action after it, such as \`${example}\`. Without one, most of these URLs lead to the list of items.`;

const SERVER_PAGE = `:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

`;

/** @type {Record<string, string>} The pages that aren't one of a kind. */
const COMMAND_GROUPS = {
  xf: "The `xf` commands install, upgrade and maintain XenForo and its add-ons.",
  "xf-designer":
    "The `xf-designer` commands turn on designer mode for a style, and copy its templates and style properties between the database and files. They're for people who build styles in their own editor.",
  "xf-embed-metadata":
    "The `xf-embed-metadata` commands rebuild the data XenForo stores with each message about what's embedded in it. They're for administrators of the server.",
  "xf-rebuild":
    "The `xf-rebuild` commands rebuild caches, counters and other data XenForo works out from your content. They're for administrators of the server, and suit large boards, where the same jobs take a long time in a browser.",
  "xf-addon":
    "The `xf-addon` commands create an add-on, export its data, check it and build a release. They're for add-on developers.",
  "xf-make":
    "The `xf-make` commands create the files of a new part of an add-on, such as a controller, an entity or an option. They're for add-on developers, and run only when development mode is on.",
  export:
    "These commands write development data from the database to the files in an add-on's `_output` folder. They're for add-on developers, and run only when development mode is on.",
  import:
    "These commands read development data from the files in an add-on's `_output` folder into the database. They're for add-on developers, and run only when development mode is on.",
  other:
    "These commands generate code, check it, and rebuild templates, phrases and metadata during development. They're for add-on developers, and most run only when development mode is on.",
};

/**
 * @param {Page} page One that lists permissions.
 * @param {Context} context
 * @returns {boolean} Whether any of them is in a group for moderators.
 */
function hasModeratorGroup(page, context) {
  const { groupTitles = {} } = context.reference("permission");
  return page.covers.some((id) =>
    /moderator/iu.test(
      groupTitles[
        /** @type {{ interfaceGroup: string } & import("./context.mjs").Item} */ (
          context.item(id)
        ).interfaceGroup
      ] ?? "",
    ),
  );
}

/**
 * The opening paragraph: what the page lists, who uses it, and where in
 * XenForo to find it.
 *
 * @param {Page} page
 * @param {Context} context
 * @returns {string} Markdown.
 */
export function intro(page, context) {
  /**
   * @param {string} to
   * @param {string} text
   */
  const link = (to, text) =>
    `[${text}](${relativeLink(page.path, context.page(to).path)})`;
  const kind = pageKind(page);
  const addOn = page.covers.at(0)?.split(":")[1] ?? "XF";
  const owner = addOn === "XF" ? "XenForo" : `XenForo ${addOnName(addOn)}`;
  const file = path.posix.basename(page.path, ".md");
  const isDevs = page.path.startsWith("docs/devs/");

  if (kind === undefined) {
    if (Object.hasOwn(LANDING_INTROS, page.path)) {
      return LANDING_INTROS[page.path](link);
    }
    const name = addOnName(
      {
        "media-gallery": "XFMG",
        "resource-manager": "XFRM",
        "enhanced-search": "XFES",
      }[page.path.split("/")[3]] ?? "",
    );
    if (!name) {
      throw new Error(`${page.path} has no opening paragraph`);
    }
    return page.path.includes("/permissions/")
      ? `XenForo ${name} adds these permissions, which decide what each member and moderator can do in the gallery. Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**. Each page here lists some of the add-on's permission groups, with the exact name and ID of each permission.`
      : `These pages list the parts the XenForo ${name} add-on adds to your board, for administrators. Use them to look up an exact name, ID or default. The add-on's own pages, starting with ${link(`docs/manual/official-add-ons/${page.path.split("/")[3]}/index.md`, context.page(`docs/manual/official-add-ons/${page.path.split("/")[3]}/index.md`).title)}, explain how to use them.`;
  }

  switch (kind) {
    case "option": {
      const concept = link("docs/manual/concepts/board/options.md", "options");
      const group = pageGroup(page, context)?.title;
      const debugOnly = context.reference("option").debugOnlyGroups ?? [];
      if (addOn === "XFES") {
        return `XenForo Enhanced Search keeps its settings in these ${concept}. Administrators change them in the admin control panel at **Setup > Enhanced search**. They're also in the list of options, at **Setup > Options > Debug options**, but only in ${link("docs/devs/concepts/add-ons/debugging.md", "debug mode")} and with advanced options shown, and you can change only **Enhanced search enabled** there.`;
      }
      if (addOn !== "XF") {
        const { groupTitles = {} } = context.reference("option");
        const [id] = /** @type {import("./options.mjs").Option} */ (
          context.item(page.covers[0])
        ).groups;
        return `The ${owner} add-on adds ${page.covers.length === 1 ? "this option" : `these ${concept}`}. ${page.covers.length === 1 ? "Administrators find it" : "Administrators change them"} in the admin control panel at **Setup > Options > ${groupTitles[id] ?? id}**.`;
      }
      const hidden = debugOnly.includes(pageGroup(page, context)?.id ?? "");
      return `These ${concept} are in the **${group ?? page.title}** group. Administrators change them in the admin control panel at **Setup > Options > ${group ?? page.title}**.${
        hidden
          ? ` XenForo shows this group only in ${link("docs/devs/concepts/add-ons/debugging.md", "debug mode")}.`
          : ""
      }`;
    }
    case "permission": {
      const concept = link(
        "docs/manual/concepts/groups-and-permissions/permissions.md",
        "permissions",
      );
      const elsewhere = /moderator/iu.test(page.title)
        ? ` They also set them for each moderator at **Groups & permissions > Staff > Moderators**.`
        : hasModeratorGroup(page, context)
          ? ` They also set those in the moderator groups for each moderator at **Groups & permissions > Staff > Moderators**.`
          : page.title === "Forum permissions"
            ? ` ${link(
                NODE_PERMISSIONS,
                context.page(NODE_PERMISSIONS).title,
              )} explains how to give a group or member different values in one forum.`
            : "";
      return `${
        addOn === "XF"
          ? `These ${concept} are in XenForo's **${page.title}** group.`
          : `The ${owner} add-on adds these ${concept}.`
      } Administrators set them in the admin control panel, for a user group at **Groups & permissions > Permissions > User group permissions** and for one member at **Groups & permissions > Permissions > User permissions**.${elsewhere} ${link(PERMISSION_VALUES, context.page(PERMISSION_VALUES).title)} explains what happens when a member's groups have different values.`;
    }
    case "criteria":
      return `${link("docs/manual/concepts/board/criteria.md", "Criteria")} decide which members, or which pages, something applies to. Administrators choose them in the admin control panel when they edit a notice (**Communication > Notices**), a trophy (**Users > User customization > Trophies**) or a user group promotion (**Groups & permissions > User group promotions**). Only notices have page criteria. ${addOn === "XF" ? "Your custom user fields have criteria too, which this list doesn't include." : `These are the criteria the ${owner} add-on adds.`} The rule is the name XenForo stores the criterion under.`;
    case "bb-code":
      return `${link("docs/manual/concepts/content/bb-code.md", "BB code")} is how members format their messages. ${addOn === "XF" ? "These are the BB codes built in to XenForo" : `This is the BB code the ${owner} add-on adds`}, for anyone who writes messages or supports people who do. Administrators add more at **Content > BB code > Custom BB codes** in the admin control panel.`;
    case "cron": {
      const cloud =
        addOn === "XF"
          ? `

:::note[XenForo Cloud]
On XenForo Cloud, **Send activity summary email** runs at a time of day set for your board.
:::`
          : "";
      return `${link("docs/manual/concepts/system/cron-entries.md", "Cron entries")} are the jobs XenForo runs on a schedule. These are the ones ${addOn === "XF" ? "XenForo includes" : `the ${owner} add-on adds`}, with the schedule each one starts with. Administrators find them in the admin control panel at **Tools > Cron entries**.${cloud}`;
    }
    case "widget":
      return `A widget definition is a kind of ${link("docs/manual/concepts/board/widgets.md", "widget")} you can add to your board. These are the ones ${addOn === "XF" ? "XenForo includes" : `the ${owner} add-on adds`}. Administrators choose one when they add a widget in the admin control panel at **Appearance > Widgets**.`;
    case "style-property":
      return `${link("docs/manual/concepts/styles-and-languages/style-properties.md", "Style properties")} are the settings of a style, such as its colors and spacing, sorted into groups. ${page.covers.length === 1 ? `This is the group the ${owner} add-on adds` : "These are the groups XenForo includes"}. Administrators find them in the admin control panel at **Appearance > Styles & templates > Style properties**.`;
    case "template-function":
      return `These are template functions ${addOn === "XF" ? "XenForo includes" : `the ${owner} add-on adds`}, for anyone who edits templates. You call one inside a template, such as \`{{ count($items) }}\`. An argument with \`=\` after it is optional, and \`...\` means the function takes any number of further arguments. ${link(TEMPLATE_SYNTAX, "Template syntax")} explains where you can use them.`;
    case "template-filter":
      return `A filter changes a value as a template prints it, such as \`{$name|to_upper}\`. These are the filters XenForo includes, for anyone who edits templates. An argument with \`=\` after it is optional. ${link(TEMPLATE_SYNTAX, "Template syntax")} explains how to apply one.`;
    case "template-tag":
      return `These are the template tags XenForo includes, for anyone who edits templates. You write one like an HTML tag, such as \`<xf:avatar user="$user" size="m" />\`. ${link(TEMPLATE_SYNTAX, "Template syntax")} explains how they work.`;
    case "cli": {
      const group = Object.hasOwn(COMMAND_GROUPS, file)
        ? COMMAND_GROUPS[file]
        : `The ${owner} add-on adds these commands, for administrators of the server.`;
      const designer =
        file === "xf-designer"
          ? ` ${link(DESIGNER_MODE, context.page(DESIGNER_MODE).title)} has the steps. They work only when \`$config['designer']['enabled']\` is \`true\` in \`src/config.php\`: see ${link(CONFIG_SETTINGS, context.page(CONFIG_SETTINGS).title)}.`
          : "";
      return `${isDevs ? "" : SERVER_PAGE}${group}${designer} Run them on your server from the folder XenForo is installed in; ${link(COMMAND_LINE, context.page(COMMAND_LINE).title)} explains how. Under each command, a name in angle brackets is a value you fill in, and square brackets mean you can leave that part out.`;
    }
    case "code-event":
      return `Add-on developers use a ${link("docs/devs/concepts/architecture/code-events.md", "code event")} to run their own code at a set point in XenForo. In the admin control panel, the events are at **Development > Execution manipulation > Code events** when development mode is on. An argument with \`&\` before its name is passed by reference, so a listener can change it. The event hint is what a listener can be limited to.`;
    case "entity-column-type":
      return `Add-on developers give each column of an ${link("docs/devs/concepts/data/entities-finders-repositories.md", "entity")} one of these types, in the \`columns\` array that its \`getStructure()\` method sets up. For example, \`'title' => ['type' => self::STR]\` is a column that holds text. They're constants of the \`XF\\Mvc\\Entity\\Entity\` class.`;
    case "acp-navigation":
      return isDevs
        ? `This list has every entry in the **Development** menu of the admin control panel, for add-on developers, with a link to the page that covers it. XenForo shows that menu only when ${link(DEVELOPMENT_MODE, "development mode")} is on.`
        : `This list has every entry in the menu of the ${link(ADMIN_PANEL, "admin control panel")}, for administrators, with a link to the page that covers it. Each menu has a row for the entries straight under it and one for each of its sections. The list includes the entries the official add-ons add. An administrator sees only the entries their permissions allow. The **Development** menu is in ${link(DEVELOPMENT_PAGES, "a list for add-on developers")}.`;
    case "route":
      return isDevs
        ? `This list has every route of the development pages in the admin control panel, for add-on developers. XenForo shows their menu only when ${link(DEVELOPMENT_MODE, "development mode")} is on. The URLs start from the folder XenForo is installed in. ${adminRoutes("admin.php?code-events/<event_id>/edit")}`
        : file === "admin-control-panel"
          ? `This list has every route of the admin control panel, by menu, for administrators who link to one of its pages. It includes the routes the official add-ons add, and a few that only answer requests from XenForo's own pages. ${link(DEVELOPMENT_ROUTES, context.page(DEVELOPMENT_ROUTES).title)} lists those of the **Development** menu. The URLs start from the folder XenForo is installed in. ${adminRoutes("admin.php?cron/<entry_id>/edit")}`
          : `This list has every route of the public side of your board for ${file === "members-and-accounts" ? "members, accounts and messages" : "forums, content and the official add-ons"}, for administrators who write route filters, menu links or redirects. It includes a few that only answer requests from XenForo's own pages. The URLs start from your board's own URL. Replace each part in angle brackets with the value it names, such as the title or ID of a thread. Many pages have an action after that, such as \`threads/<title>.<thread_id>/reply\`. Without ${link(FRIENDLY_URLS, "friendly URLs")}, \`index.php?\` comes before the route, and XenForo leaves titles out when [Include content title in URLs](${relativeLink(page.path, context.home.get("option:XF:includeTitleInUrls")?.path ?? "")}#includeTitleInUrls) is off.`;
    default:
      throw new Error(`${page.path} has no opening paragraph`);
  }
}

/**
 * The `## Related` section: the task pages that use the most of the page's
 * items, then the pages that explain them, then the page's own section.
 *
 * @param {Page} page
 * @param {Context} context
 * @returns {string} Markdown, starting with the heading.
 */
export function related(page, context) {
  const kind = pageKind(page);
  const explain = [
    ...PAGE_CONCEPTS.filter(({ test }) => test.test(page.path)).flatMap(
      ({ pages }) => pages,
    ),
    ...(kind === undefined
      ? (LANDING_CONCEPTS[page.path] ?? [])
      : CONCEPTS[kind]),
  ].map((concept) => context.page(concept));

  const section = parentLanding(page, context);
  const pages = new Set([
    ...context
      .relatedTasks(page, MAX_RELATED)
      .slice(0, MAX_RELATED - explain.length - (section ? 1 : 0)),
    ...explain,
    ...(section ? [section] : []),
  ]);
  pages.delete(page);

  return `## Related\n\n${stringify([
    list([...pages].map((other) => context.linkTo(page, other))),
  ])}`;
}

/** @type {Record<string, string[]>} */
const LANDING_CONCEPTS = {
  "docs/manual/reference/index.md": [
    "docs/manual/running/index.md",
    "docs/devs/reference/index.md",
  ],
  "docs/devs/reference/index.md": ["docs/manual/reference/index.md"],
  "docs/manual/reference/options/index.md": [
    ...CONCEPTS.option,
    "docs/manual/running/system/admin-control-panel/show-advanced-options.md",
  ],
  "docs/manual/reference/permissions/index.md": CONCEPTS.permission,
  "docs/manual/reference/templates/index.md": CONCEPTS["template-tag"],
  "docs/manual/reference/templates/functions/index.md":
    CONCEPTS["template-tag"],
  "docs/manual/reference/templates/tags/index.md": CONCEPTS["template-tag"],
  "docs/manual/reference/commands/index.md": CONCEPTS.cli,
  "docs/manual/reference/board-urls/index.md": CONCEPTS.route,
  "docs/devs/reference/code-events/index.md": CONCEPTS["code-event"],
  "docs/devs/reference/commands/index.md": CONCEPTS.cli,
  "docs/devs/reference/commands/xf-dev/index.md": [
    DEVELOPMENT_MODE,
    ...CONCEPTS.cli,
  ],
};

/**
 * @param {Page} page
 * @param {Context} context
 * @returns {Page | undefined} The nearest landing page above it.
 */
function parentLanding(page, context) {
  const folder = path.posix.dirname(page.path);
  const own = context.byPath.get(`${folder}/index.md`);
  return own && own !== page
    ? own
    : context.byPath.get(`${path.posix.dirname(folder)}/index.md`);
}
