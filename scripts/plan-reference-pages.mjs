// Plans the generated reference pages, homes the admin navigation and route
// items, and fills each page's `replaces` from the old URL map:
// node scripts/plan-reference-pages.mjs [--plan <file>]
// It rewrites `data/page-plan.json` in place. The curated pages in it are kept
// as they are; the reference pages and every generated id are planned again,
// so running it twice gives the same plan. Any problem it finds fails the run.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { normalizeUrl } from "./list-site-urls.mjs";
import { isTitleTooLong, TITLE_LIMIT } from "./title-limit.mjs";

/**
 * @typedef {object} Item
 * @property {string} id
 * @property {string} kind
 * @property {string} addOn
 * @property {string} title
 * @property {string | null} description
 * @property {string} audience `manual` or `devs`.
 * @property {boolean} curated
 * @property {string[]} [related]
 */

/**
 * @typedef {object} Page
 * @property {string} path
 * @property {string} [url]
 * @property {string} title
 * @property {string} [sidebarLabel] A shorter title for the sidebar.
 * @property {string} [description]
 * @property {string} type
 * @property {string} section
 * @property {string[]} covers
 * @property {string[]} [replaces]
 * @property {string} batch
 */

/**
 * The parts of `data/2.3/` that decide which reference page an item goes on.
 *
 * @typedef {object} ReferenceData
 * @property {Record<string, string[]>} optionGroups Option id to its groups.
 * @property {Record<string, string>} optionGroupTitles
 * @property {Record<string, string>} permissionGroups Permission id to its
 * interface group.
 * @property {Record<string, string>} permissionGroupTitles
 * @property {Record<string, string>} commands CLI id to its command name.
 */

/** Kinds whose home is a reference page, never a curated page. */
export const REFERENCE_KINDS = new Set([
  "option",
  "permission",
  "criteria",
  "bb-code",
  "cron",
  "widget",
  "style-property",
  "template-function",
  "template-filter",
  "template-tag",
  "cli",
  "code-event",
  "entity-column-type",
]);

/** Kinds that go to the curated page whose `related` lists them. */
export const LINKED_KINDS = new Set(["acp-navigation", "route"]);

/** A reference page holding more items than this is split by group. */
export const SPLIT_LIMIT = 60;

/** An add-on with fewer reference pages than this gets no `reference/` folder. */
export const MIN_REFERENCE_FOLDER = 3;

/** The most pages in one batch. */
export const BATCH_SIZE = 8;

/**
 * The homes of admin navigation entries and routes that several curated pages
 * list, where the first of them isn't the page to read about it. The other
 * entries need no line here: `homeLinkedItems` finds their page.
 */
export const HOMES = /** @type {Record<string, string>} */ (
  Object.fromEntries(
    Object.entries({
      "docs/manual/installing/email/test-outbound-email.md": [
        "acp-navigation:XF:testOutboundEmail",
      ],
      "docs/manual/official-add-ons/resource-manager/running/create-resource-prefixes.md":
        ["acp-navigation:XFRM:xfrmPrefixes"],
      "docs/manual/official-add-ons/resource-manager/using/read-updates-and-versions.md":
        ["route:XFRM:public:resources/update"],
      "docs/manual/running/appearance/navigation-and-widgets/create-an-advertisement.md":
        ["acp-navigation:XF:advertising"],
      "docs/manual/running/appearance/styles/create-a-style.md": [
        "acp-navigation:XF:styles",
      ],
      "docs/manual/running/appearance/styles/customize-style-properties.md": [
        "acp-navigation:XF:styleProperties",
      ],
      "docs/manual/running/appearance/styles/templates/edit-a-template.md": [
        "acp-navigation:XF:templates",
        "route:XF:admin:templates",
      ],
      "docs/manual/running/communication-and-seo/integrations/create-a-webhook.md":
        ["acp-navigation:XF:webhooks"],
      "docs/manual/running/communication-and-seo/integrations/create-an-api-key.md":
        ["acp-navigation:XF:apiKeys"],
      "docs/manual/running/communication-and-seo/integrations/create-an-oauth2-client.md":
        ["acp-navigation:XF:oAuthClients"],
      "docs/manual/running/communication-and-seo/search-engines/view-the-sitemap-log.md":
        ["acp-navigation:XF:sitemapLog"],
      "docs/manual/running/forums-and-content/threads/create-a-thread-prompt.md":
        ["acp-navigation:XF:threadPrompts"],
      "docs/manual/running/members/staff/add-an-administrator.md": [
        "acp-navigation:XF:admins",
      ],
      "docs/manual/running/members/user-upgrades/configure-a-payment-profile.md":
        ["acp-navigation:XF:paymentProfiles"],
      "docs/manual/running/members/user-upgrades/look-up-a-payment.md": [
        "acp-navigation:XF:paymentProviderLog",
      ],
      "docs/manual/running/spam-and-safety/bans-and-warnings/ban-a-member.md": [
        "acp-navigation:XF:bannedUsers",
      ],
      "docs/manual/running/spam-and-safety/bans-and-warnings/ban-an-email-address.md":
        ["acp-navigation:XF:bannedEmails"],
      "docs/manual/running/spam-and-safety/bans-and-warnings/ban-an-ip-address.md":
        ["acp-navigation:XF:bannedIps"],
      "docs/manual/running/spam-and-safety/bans-and-warnings/discourage-an-ip-address.md":
        ["acp-navigation:XF:discouragedIps"],
      "docs/manual/running/spam-and-safety/spam/add-a-qa-captcha-question.md": [
        "acp-navigation:XF:qAndACaptcha",
      ],
      "docs/manual/running/spam-and-safety/spam/undo-a-spam-cleaner-action.md":
        ["acp-navigation:XF:spamCleanerLog"],
      "docs/manual/running/spam-and-safety/spam/view-the-spam-trigger-log.md": [
        "acp-navigation:XF:spamTriggerLog",
      ],
      "docs/manual/running/spam-and-safety/terms-and-privacy/view-the-cookie-consent-log.md":
        ["acp-navigation:XF:cookieConsentLog"],
      "docs/manual/running/system/add-ons/install-an-add-on.md": [
        "acp-navigation:XF:listAddOns",
      ],
      "docs/manual/running/system/admin-control-panel/index.md": [
        "acp-navigation:XF:setup",
      ],
      "docs/manual/running/system/board-settings/create-a-help-page.md": [
        "acp-navigation:XF:helpPages",
      ],
      "docs/manual/running/system/board-settings/make-the-board-installable.md":
        ["acp-navigation:XF:pwa"],
      "docs/manual/running/system/board-settings/view-the-image-and-link-proxy-logs.md":
        ["acp-navigation:XF:imageProxyLog", "acp-navigation:XF:linkProxyLog"],
      "docs/manual/running/system/logs-and-maintenance/rebuild-caches.md": [
        "acp-navigation:XF:rebuildCaches",
      ],
      "docs/manual/running/system/logs-and-maintenance/test-image-proxy.md": [
        "acp-navigation:XF:testImageProxy",
      ],
      "docs/manual/running/system/logs-and-maintenance/view-the-admin-log.md": [
        "acp-navigation:XF:adminLog",
      ],
      "docs/manual/running/system/logs-and-maintenance/view-the-email-bounce-log.md":
        ["acp-navigation:XF:emailBounceLog"],
      "docs/manual/using/account/authorized-applications.md": [
        "route:XF:public:account/applications",
      ],
    }).flatMap(([home, ids]) => ids.map((id) => [id, home])),
  )
);

/** Pages whose URL isn't the one their path gives. */
export const SLUGS = /** @type {Record<string, string>} */ ({
  // The manual's landing page is the site's home page, as it was before
  "docs/manual/index.md": "/",
});

/** Folder order where it isn't the order pages first appear in. */
export const FOLDER_ORDER = /** @type {Record<string, string[]>} */ ({
  docs: ["manual", "devs"],
  "docs/manual": [
    "get-started",
    "installing",
    "xenforo-cloud",
    "running",
    "moderating",
    "using",
    "concepts",
    "troubleshooting",
    "official-add-ons",
    "account",
    "reference",
  ],
  "docs/manual/xenforo-cloud": ["subscription"],
  "docs/manual/running": [
    "forums-and-content",
    "members",
    "spam-and-safety",
    "appearance",
    "communication-and-seo",
    "system",
  ],
  "docs/manual/running/forums-and-content": [
    "nodes",
    "threads",
    "attachments",
    "posting",
  ],
  "docs/manual/running/members": [
    "users",
    "profiles-and-trophies",
    "registration-and-login",
    "groups-and-permissions",
    "staff",
    "user-upgrades",
  ],
  "docs/manual/running/spam-and-safety": [
    "spam",
    "bans-and-warnings",
    "terms-and-privacy",
  ],
  "docs/manual/running/appearance": [
    "styles",
    "languages",
    "navigation-and-widgets",
  ],
  "docs/manual/running/communication-and-seo": [
    "communication",
    "search-engines",
    "integrations",
  ],
  "docs/manual/running/system": [
    "admin-control-panel",
    "board-settings",
    "add-ons",
    "logs-and-maintenance",
  ],
  "docs/devs": ["get-started", "guides", "concepts", "rest-api", "reference"],
});

/** Page titles for option groups whose title doesn't read well with "options". */
const OPTION_GROUP_TITLES = /** @type {Record<string, string>} */ ({
  Attachments: "Attachment options",
  Messages: "Message options",
  "External service providers": "External service provider options",
});

/**
 * Permission groups that share a page when an add-on's permissions are split
 * by group, so that no page lists only a handful: group to the page's title.
 */
const SHARED_PERMISSION_PAGES = /** @type {Record<string, string>} */ ({
  xfmgAlbum: "XFMG: Album permissions",
  xfmgAlbumModerator: "XFMG: Album permissions",
  xfmgMedia: "XFMG: Media and upload quota permissions",
  xfmgMediaModerator: "XFMG: Media and upload quota permissions",
  xfmgUploadQuotas: "XFMG: Media and upload quota permissions",
  xfmgComment: "XFMG: Comment and note permissions",
  xfmgCommentModerator: "XFMG: Comment and note permissions",
  xfmgNote: "XFMG: Comment and note permissions",
  xfmgNoteModerator: "XFMG: Comment and note permissions",
});

/** @type {Record<string, { folder: string, name: string }>} */
const ADD_ONS = {
  XFMG: { folder: "media-gallery", name: "Media Gallery" },
  XFRM: { folder: "resource-manager", name: "Resource Manager" },
  XFES: { folder: "enhanced-search", name: "Enhanced Search" },
  XFI: { folder: "importers", name: "Importer" },
  XFAws: { folder: "amazon-s3", name: "Amazon S3" },
  XF301VB: { folder: "vbulletin-redirects", name: "vBulletin redirect" },
};

/**
 * How each reference kind is named. `slug` is the page's file name on an
 * add-on's reference folder; `noun` follows the add-on's name in a title.
 *
 * @type {Record<string, { slug: string, noun: string, order: number }>}
 */
const KINDS = {
  option: { slug: "options", noun: "options", order: 1 },
  permission: { slug: "permissions", noun: "permissions", order: 2 },
  criteria: { slug: "criteria", noun: "criteria", order: 3 },
  "bb-code": { slug: "bb-codes", noun: "BB codes", order: 4 },
  cron: { slug: "cron-entries", noun: "cron entries", order: 5 },
  widget: { slug: "widgets", noun: "widget definitions", order: 6 },
  "style-property": {
    slug: "style-properties",
    noun: "style property groups",
    order: 7,
  },
  "template-function": {
    slug: "template-functions",
    noun: "template functions",
    order: 8,
  },
  "template-filter": {
    slug: "template-filters",
    noun: "template filters",
    order: 9,
  },
  "template-tag": { slug: "template-tags", noun: "template tags", order: 10 },
  cli: { slug: "commands", noun: "commands", order: 11 },
  "code-event": { slug: "code-events", noun: "code events", order: 12 },
  "entity-column-type": {
    slug: "entity-column-types",
    noun: "entity column types",
    order: 13,
  },
};

/** The fixed reference pages of the manual and the developer docs. */
const FIXED =
  /** @type {Record<string, { title: string, description: string, order: number }>} */ ({
    "docs/manual/reference/criteria.md": {
      title: "Criteria",
      description:
        "Each user and page criterion XenForo offers, and what it matches.",
      order: 3,
    },
    "docs/manual/reference/bb-codes.md": {
      title: "Built-in BB codes",
      description:
        "The BB codes XenForo includes, with what each one does and an example.",
      order: 4,
    },
    "docs/manual/reference/cron-entries.md": {
      title: "Cron entries",
      description: "The cron entries XenForo includes, and when each one runs.",
      order: 5,
    },
    "docs/manual/reference/widgets.md": {
      title: "Widget definitions",
      description:
        "The widget definitions XenForo includes, and what a widget of each kind shows.",
      order: 6,
    },
    "docs/manual/reference/style-properties.md": {
      title: "Style property groups",
      description:
        "The groups of style properties in every style, and what each group controls.",
      order: 7,
    },
    "docs/manual/reference/admin-control-panel-pages.md": {
      title: "Admin control panel pages",
      description:
        "Every entry in the admin control panel's menu, by menu and section.",
      order: 20,
    },
    "docs/manual/reference/board-urls.md": {
      title: "Board URLs",
      description:
        "The URLs of your board's pages and of its admin control panel pages.",
      order: 21,
    },
    "docs/devs/reference/code-events.md": {
      title: "Code events",
      description:
        "Every code event XenForo fires, with its arguments and event hint.",
      order: 1,
    },
    "docs/devs/reference/entity-column-types.md": {
      title: "Entity column types",
      description:
        "The column types an entity structure can use, with the value of each constant.",
      order: 3,
    },
    "docs/devs/reference/admin-control-panel-pages.md": {
      title: "Development pages in the admin control panel",
      description:
        "Every entry in the admin control panel's Development menu, by section.",
      order: 20,
    },
    "docs/devs/reference/routes.md": {
      title: "Development routes",
      description: "The admin control panel routes of the development pages.",
      order: 21,
    },
  });

/** Landing pages of the reference folders, by folder. */
const LANDINGS =
  /** @type {Record<string, { title: string, description: string }>} */ ({
    "docs/manual/reference": {
      title: "Reference",
      description:
        "Lists of XenForo's options, permissions, criteria, template syntax, commands and other built-in parts.",
    },
    "docs/manual/reference/options": {
      title: "Options by group",
      description:
        "Every option in the admin control panel, one page for each option group.",
    },
    "docs/manual/reference/permissions": {
      title: "Permissions by group",
      description:
        "Every permission you can set on user groups, members and nodes, one page for each permission group.",
    },
    "docs/manual/reference/templates": {
      title: "Template functions, filters and tags",
      description:
        "The functions, filters and tags you can use in XenForo's template syntax.",
    },
    "docs/manual/reference/commands": {
      title: "Command line commands",
      description:
        "The commands of XenForo's command line tool for administrators, one page for each group of commands.",
    },
    "docs/devs/reference": {
      title: "Developer reference",
      description:
        "Lists of XenForo's code events, development commands, entity column types and development pages.",
    },
    "docs/devs/reference/commands": {
      title: "Development commands",
      description:
        "The command line commands for building add-ons, one page for each group of commands.",
    },
  });

/** Templates pages, by kind. */
const TEMPLATE_PAGES =
  /** @type {Record<string, { slug: string, title: string, description: string }>} */ ({
    "template-function": {
      slug: "functions",
      title: "Template functions",
      description:
        "The functions you can call in XenForo templates, with their arguments.",
    },
    "template-filter": {
      slug: "filters",
      title: "Template filters",
      description:
        "The filters you can apply to values in XenForo templates, with their arguments.",
    },
    "template-tag": {
      slug: "tags",
      title: "Template tags",
      description:
        "The xf: tags you can use in XenForo templates, with the attributes each one requires.",
    },
  });

/**
 * A group page of a split reference page.
 *
 * @typedef {object} SplitGroup
 * @property {string} slug
 * @property {string} title
 * @property {string} description
 */

/**
 * How a core reference page is split when it holds more than `SPLIT_LIMIT`
 * items. The page becomes the landing page of a folder of the same name,
 * with one page for each group: the groups given, each item placed by
 * `groupOf`, or else ranges of the alphabet of about the same size.
 *
 * @typedef {object} Split
 * @property {SplitGroup[]} [groups]
 * @property {(id: string, data: ReferenceData) => string} [groupOf] The slug
 * of an item's group.
 * @property {(from: string, to: string) => SplitGroup} [range] The group page
 * for the items whose names start with the letters `from` to `to`.
 */

/** Route prefixes of the board URLs for accounts, members and messages. */
const MEMBER_ROUTES = new Set([
  "account",
  "account-confirmation",
  "conversations",
  "direct-messages",
  "email-stop",
  "login",
  "logout",
  "lost-password",
  "members",
  "oauth2",
  "online",
  "profile-posts",
  "purchase",
  "register",
  "security-lock",
  "warnings",
  "watched",
]);

/** First words of the code events fired while the app handles a request. */
const REQUEST_EVENTS = new Set([
  "app",
  "controller",
  "cookie",
  "dispatcher",
  "home",
  "http",
  "navigation",
  "notices",
  "page",
  "router",
  "session",
]);

/** First words of the code events about add-ons, entities and users. */
const DATA_EVENTS = new Set([
  "addon",
  "entity",
  "import",
  "member",
  "mounted",
  "user",
  "visitor",
]);

/**
 * @param {string} id A public or admin route, such as `route:XF:public:login`.
 * @returns {string} The name of the "Board URLs" page it goes on.
 */
export function boardUrlPage(id) {
  const [, , app = "", route = ""] = id.split(":");
  if (app === "admin") {
    return "admin-control-panel";
  }
  return MEMBER_ROUTES.has(route.split("/")[0] ?? "")
    ? "members-and-accounts"
    : "forums-and-content";
}

/** The core reference pages that are split when they're too long. */
export const SPLITS = /** @type {Record<string, Split>} */ ({
  "docs/manual/reference/board-urls.md": {
    groups: [
      {
        slug: "members-and-accounts",
        title: "Member and account URLs",
        description:
          "The URLs of the board's account, login, profile and message pages.",
      },
      {
        slug: "forums-and-content",
        title: "Forum and content URLs",
        description:
          "The URLs of the board's forum, thread, search and other content pages.",
      },
      {
        slug: "admin-control-panel",
        title: "Admin control panel URLs",
        description: "The URLs of admin control panel pages.",
      },
    ],
    groupOf: boardUrlPage,
  },
  "docs/devs/reference/code-events.md": {
    groups: [
      {
        slug: "application-and-requests",
        title: "Application and request code events",
        description:
          "Code events fired as the app starts and handles a request: setup, routing, dispatching, rendering, sessions and HTTP.",
      },
      {
        slug: "add-ons-entities-and-users",
        title: "Add-on, entity and user code events",
        description:
          "Code events fired when add-ons are installed or rebuilt, entities are saved or deleted, and users change or merge.",
      },
      {
        slug: "templates-and-content",
        title: "Template, BB code and content code events",
        description:
          "Code events for templates, BB code, the editor, criteria, email, search, spam checks and other content services.",
      },
    ],
    groupOf: (id) => {
      const word = (id.split(":").at(-1) ?? "").split("_")[0] ?? "";
      if (REQUEST_EVENTS.has(word)) {
        return "application-and-requests";
      }
      return DATA_EVENTS.has(word)
        ? "add-ons-entities-and-users"
        : "templates-and-content";
    },
  },
  "docs/devs/reference/commands/xf-dev.md": {
    groups: [
      {
        slug: "export",
        title: "xf-dev export commands",
        description:
          "The xf-dev commands that export an add-on's development output to files, with their arguments and options.",
      },
      {
        slug: "import",
        title: "xf-dev import commands",
        description:
          "The xf-dev commands that import development output from files into the database, with their arguments and options.",
      },
      {
        slug: "other",
        title: "Other xf-dev commands",
        description:
          "The xf-dev commands for code generation, checks, metadata and recompiling, with their arguments and options.",
      },
    ],
    groupOf: (id, data) => {
      const command = lookup(data.commands, id) ?? "";
      const name = command.slice(command.indexOf(":") + 1);
      const action = name.split("-")[0] ?? "";
      return action === "export" || action === "import" ? action : "other";
    },
  },
  "docs/manual/reference/templates/functions.md": {
    range: (from, to) => ({
      slug: `functions-${from}-to-${to}`,
      title: `Template functions ${from.toUpperCase()} to ${to.toUpperCase()}`,
      description: `The template functions from ${from.toUpperCase()} to ${to.toUpperCase()}, with their arguments.`,
    }),
  },
  "docs/manual/reference/templates/tags.md": {
    range: (from, to) => ({
      slug: `tags-${from}-to-${to}`,
      title: `Template tags ${from.toUpperCase()} to ${to.toUpperCase()}`,
      description: `The xf: template tags from ${from.toUpperCase()} to ${to.toUpperCase()}, with the attributes each one requires.`,
    }),
  },
});

/**
 * A record's value for a key it may not have.
 *
 * @template T
 * @param {Record<string, T>} record
 * @param {string} key
 * @returns {T | undefined}
 */
function lookup(record, key) {
  return Object.hasOwn(record, key) ? record[key] : undefined;
}

/**
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * @param {string} text
 * @returns {string}
 */
function lowerFirst(text) {
  // Keep abbreviations such as "BB" and "XML" in capitals
  return /^[A-Z][a-z]/.test(text)
    ? text.charAt(0).toLowerCase() + text.slice(1)
    : text;
}

/**
 * The URL a page is served at, with `routeBasePath: "/"`.
 *
 * @param {string} pagePath Such as `docs/manual/running/index.md`.
 * @returns {string}
 */
export function pageUrl(pagePath) {
  const slug = lookup(SLUGS, pagePath);
  if (slug) {
    return slug;
  }

  return normalizeUrl(
    pagePath
      .replace(/^docs\//, "")
      .replace(/\.mdx?$/, "")
      .replace(/(?:^|\/)index$/, ""),
  );
}

/**
 * @param {string} pagePath
 * @returns {"manual" | "devs"}
 */
function areaOf(pagePath) {
  return pagePath.startsWith("docs/devs/") ? "devs" : "manual";
}

/**
 * The folder of a page, relative to its area: `running/nodes`.
 *
 * @param {string} pagePath
 * @returns {string}
 */
function sectionOf(pagePath) {
  return path.posix.dirname(pagePath).replace(/^docs\/(?:manual|devs)\/?/, "");
}

/**
 * The title of an option group's page.
 *
 * @param {string} groupTitle
 * @returns {string}
 */
function optionGroupTitle(groupTitle) {
  return (
    lookup(OPTION_GROUP_TITLES, groupTitle) ??
    (/ options$/i.test(groupTitle) ? groupTitle : `${groupTitle} options`)
  );
}

/**
 * Reads the parts of `data/2.3/` that group reference items.
 *
 * @param {(name: string) => unknown} read Reads `data/2.3/<name>.json`.
 * @returns {ReferenceData}
 */
export function readReferenceData(read) {
  const options =
    /** @type {{ items: { id: string, groups: string[] }[], groupTitles: Record<string, string> }} */ (
      read("options")
    );
  const permissions =
    /** @type {{ items: { id: string, interfaceGroup: string }[], groupTitles: Record<string, string> }} */ (
      read("permissions")
    );
  const cli = /** @type {{ items: { id: string, command: string }[] }} */ (
    read("cli")
  );

  return {
    optionGroups: Object.fromEntries(
      options.items.map((item) => [item.id, item.groups]),
    ),
    optionGroupTitles: options.groupTitles,
    permissionGroups: Object.fromEntries(
      permissions.items.map((item) => [item.id, item.interfaceGroup]),
    ),
    permissionGroupTitles: permissions.groupTitles,
    commands: Object.fromEntries(
      cli.items.map((item) => [item.id, item.command]),
    ),
  };
}

/**
 * @param {Record<string, string>} titles
 * @param {string} group
 * @returns {string}
 */
function titleOf(titles, group) {
  const title = lookup(titles, group);
  if (!title) {
    throw new Error(`no title for group ${group}`);
  }
  return title;
}

/**
 * The command namespace of a CLI item: `xf-rebuild` for `xf-rebuild:search`.
 *
 * @param {ReferenceData} data
 * @param {string} id
 * @returns {string}
 */
function namespaceOf(data, id) {
  const command = lookup(data.commands, id);
  if (!command) {
    throw new Error(`no command for ${id}`);
  }
  return command.includes(":") ? command.slice(0, command.indexOf(":")) : "xf";
}

/**
 * A page being built, with the order it sorts in within its folder.
 *
 * @typedef {Page & { order: number[] }} Draft
 */

/**
 * Plans the reference pages for every generated item of a reference kind.
 *
 * @param {Item[]} items Generated items of a reference kind.
 * @param {ReferenceData} data
 * @returns {Draft[]}
 */
export function planReferenceKinds(items, data) {
  /** @type {Map<string, Draft>} */
  const pages = new Map();

  /**
   * @param {string} pagePath
   * @param {{ title: string, description: string, type?: string }} fields
   * @param {number[]} order
   * @returns {Draft}
   */
  const page = (pagePath, fields, order) => {
    let draft = pages.get(pagePath);
    if (!draft) {
      draft = {
        path: pagePath,
        title: fields.title,
        description: fields.description,
        type: fields.type ?? "reference",
        section: sectionOf(pagePath),
        covers: [],
        batch: "",
        order,
      };
      pages.set(pagePath, draft);
    }
    return draft;
  };

  /**
   * Adds the landing page of a folder.
   *
   * @param {string} folder
   * @param {{ title: string, description: string }} fields
   * @param {number[]} order
   */
  const landing = (folder, fields, order) => {
    page(`${folder}/index.md`, { ...fields, type: "explanation" }, order);
  };

  // Option groups have a page each, even when every option in the group has
  // its home on the page of another of its groups
  const coreOptions = items.filter(
    (item) =>
      item.kind === "option" && item.addOn === "XF" && item.audience !== "devs",
  );
  const groups = new Set(
    coreOptions.flatMap((item) => lookup(data.optionGroups, item.id) ?? []),
  );
  for (const group of groups) {
    const title = optionGroupTitle(titleOf(data.optionGroupTitles, group));
    page(
      `docs/manual/reference/options/${slugify(title.replace(/ options$/i, ""))}.md`,
      {
        title,
        description: `The options under Setup > Options > ${titleOf(data.optionGroupTitles, group)}, with what each one controls.`,
      },
      [1, 1],
    );
  }

  const addOnItems = items.filter(
    (item) => item.audience !== "devs" && item.addOn !== "XF",
  );
  for (const item of items.filter((item) => !addOnItems.includes(item))) {
    homeCore(item, data, page, landing).covers.push(item.id);
  }
  planAddOnKinds(addOnItems, data, page, landing);

  return [...pages.values()];
}

/**
 * @callback MakePage
 * @param {string} pagePath
 * @param {{ title: string, description: string, type?: string }} fields
 * @param {number[]} order
 * @returns {Draft}
 */

/**
 * @callback MakeLanding
 * @param {string} folder
 * @param {{ title: string, description: string }} fields
 * @param {number[]} order
 * @returns {void}
 */

/**
 * The home page of a core (not add-on) reference item.
 *
 * @param {Item} item
 * @param {ReferenceData} data
 * @param {MakePage} page
 * @param {MakeLanding} landing
 * @returns {Draft}
 */
function homeCore(item, data, page, landing) {
  const manual = "docs/manual/reference";
  const devs = "docs/devs/reference";

  if (item.audience === "devs") {
    landing(devs, lookup(LANDINGS, devs) ?? fail(devs), [0]);

    if (item.kind === "cli") {
      const namespace = namespaceOf(data, item.id);
      landing(
        `${devs}/commands`,
        lookup(LANDINGS, `${devs}/commands`) ?? fail(devs),
        [2, 0],
      );
      return page(
        `${devs}/commands/${namespace}.md`,
        {
          title: `${namespace} commands`,
          description: `The ${namespace} commands for add-on development, with their arguments and options.`,
        },
        [2, 1],
      );
    }

    const slug = lookup(KINDS, item.kind)?.slug;
    const fixed = slug ? lookup(FIXED, `${devs}/${slug}.md`) : undefined;
    if (!slug || !fixed) {
      throw new Error(`no developer reference page for ${item.id}`);
    }
    return page(`${devs}/${slug}.md`, fixed, [fixed.order]);
  }

  landing(manual, lookup(LANDINGS, manual) ?? fail(manual), [0]);

  switch (item.kind) {
    case "option": {
      landing(
        `${manual}/options`,
        lookup(LANDINGS, `${manual}/options`) ?? fail(manual),
        [1, 0],
      );
      const [group] = lookup(data.optionGroups, item.id) ?? [];
      if (!group) {
        throw new Error(`no option group for ${item.id}`);
      }
      const title = optionGroupTitle(titleOf(data.optionGroupTitles, group));
      return page(
        `${manual}/options/${slugify(title.replace(/ options$/i, ""))}.md`,
        { title, description: "" },
        [1, 1],
      );
    }
    case "permission": {
      landing(
        `${manual}/permissions`,
        lookup(LANDINGS, `${manual}/permissions`) ?? fail(manual),
        [2, 0],
      );
      const group = lookup(data.permissionGroups, item.id);
      if (!group) {
        throw new Error(`no permission group for ${item.id}`);
      }
      const title = titleOf(data.permissionGroupTitles, group);
      return page(
        `${manual}/permissions/${slugify(title.replace(/ permissions$/i, ""))}.md`,
        {
          title,
          description: `The permissions in the ${title} group, with the values and ID of each one.`,
        },
        [2, 1],
      );
    }
    case "template-function":
    case "template-filter":
    case "template-tag": {
      landing(
        `${manual}/templates`,
        lookup(LANDINGS, `${manual}/templates`) ?? fail(manual),
        [8, 0],
      );
      const template = lookup(TEMPLATE_PAGES, item.kind) ?? fail(item.kind);
      return page(`${manual}/templates/${template.slug}.md`, template, [
        8,
        lookup(KINDS, item.kind)?.order ?? 0,
      ]);
    }
    case "cli": {
      landing(
        `${manual}/commands`,
        lookup(LANDINGS, `${manual}/commands`) ?? fail(manual),
        [9, 0],
      );
      const namespace = namespaceOf(data, item.id);
      return page(
        `${manual}/commands/${namespace}.md`,
        {
          title: `${namespace} commands`,
          description: `The ${namespace} commands of XenForo's command line tool, with their arguments and options.`,
        },
        [9, 1],
      );
    }
    default: {
      const slug = lookup(KINDS, item.kind)?.slug;
      const fixed = slug ? lookup(FIXED, `${manual}/${slug}.md`) : undefined;
      if (!slug || !fixed) {
        throw new Error(`no reference page for ${item.id}`);
      }
      return page(`${manual}/${slug}.md`, fixed, [fixed.order]);
    }
  }
}

/**
 * @param {string} what
 * @returns {never}
 */
function fail(what) {
  throw new Error(`missing definition for ${what}`);
}

/**
 * Plans the reference pages of the add-ons: one page per kind in the add-on's
 * folder, split by group when a page would pass `SPLIT_LIMIT` items.
 *
 * @param {Item[]} items
 * @param {ReferenceData} data
 * @param {MakePage} page
 * @param {MakeLanding} landing
 */
function planAddOnKinds(items, data, page, landing) {
  /** @type {Map<string, Map<string, Item[]>>} Add-on to kind to items. */
  const byAddOn = new Map();
  for (const item of items) {
    const kinds =
      byAddOn.get(item.addOn) ?? /** @type {Map<string, Item[]>} */ (new Map());
    kinds.set(item.kind, [...(kinds.get(item.kind) ?? []), item]);
    byAddOn.set(item.addOn, kinds);
  }

  for (const [addOn, kinds] of byAddOn) {
    const info = lookup(ADD_ONS, addOn);
    if (!info) {
      throw new Error(`no folder for add-on ${addOn}`);
    }

    /**
     * Each kind's items, split into groups when there are too many.
     *
     * @type {{ kind: string, groups: Map<string, Item[]> | null, items: Item[] }[]}
     */
    const units = [...kinds]
      .sort(
        ([a], [b]) =>
          (lookup(KINDS, a)?.order ?? 0) - (lookup(KINDS, b)?.order ?? 0),
      )
      .map(([kind, kindItems]) => {
        const groupOf = splitter(kind, data);
        if (kindItems.length <= SPLIT_LIMIT || !groupOf) {
          return { kind, groups: null, items: kindItems };
        }
        /** @type {Map<string, Item[]>} */
        const groups = new Map();
        for (const item of kindItems) {
          const group = groupOf(item.id);
          groups.set(group, [...(groups.get(group) ?? []), item]);
        }
        return { kind, groups, items: kindItems };
      });

    const pageCount = units.reduce(
      (count, unit) => count + (unit.groups ? unit.groups.size + 1 : 1),
      0,
    );
    const addOnFolder = `docs/manual/official-add-ons/${info.folder}`;
    const folder =
      pageCount >= MIN_REFERENCE_FOLDER
        ? `${addOnFolder}/reference`
        : addOnFolder;
    if (folder !== addOnFolder) {
      landing(
        folder,
        {
          title: `${info.name} reference`,
          description: `Lists of the ${info.name} add-on's options, permissions and other built-in parts.`,
        },
        [100, 0],
      );
    }

    for (const unit of units) {
      const kind = lookup(KINDS, unit.kind) ?? fail(unit.kind);
      const title = `${info.name} ${kind.noun}`;
      const description = addOnDescription(info.name, unit.kind);

      if (!unit.groups) {
        const draft = page(
          `${folder}/${kind.slug}.md`,
          { title, description },
          [100, kind.order],
        );
        draft.covers.push(...unit.items.map((item) => item.id));
        continue;
      }

      landing(`${folder}/${kind.slug}`, { title, description }, [
        100,
        kind.order,
        0,
      ]);
      for (const [group, groupItems] of unit.groups) {
        const groupTitle = lowerFirst(group.replace(/^[A-Z0-9]+: /, ""));
        const draft = page(
          `${folder}/${kind.slug}/${slugify(groupTitle.replace(new RegExp(` ${kind.noun}$`), ""))}.md`,
          {
            title: `${info.name} ${groupTitle}`,
            description: `The ${info.name} ${groupTitle}, with the values and ID of each one.`,
          },
          [100, kind.order, 1],
        );
        draft.covers.push(...groupItems.map((item) => item.id));
      }
    }
  }
}

/**
 * How a kind is split into groups, if it can be.
 *
 * @param {string} kind
 * @param {ReferenceData} data
 * @returns {((id: string) => string) | null}
 */
function splitter(kind, data) {
  switch (kind) {
    case "option":
      return (id) =>
        titleOf(
          data.optionGroupTitles,
          lookup(data.optionGroups, id)?.[0] ?? "",
        );
    case "permission":
      return (id) => {
        const group = lookup(data.permissionGroups, id) ?? "";
        return (
          lookup(SHARED_PERMISSION_PAGES, group) ??
          titleOf(data.permissionGroupTitles, group)
        );
      };
    case "cli":
      return (id) => `${namespaceOf(data, id)} commands`;
    default:
      return null;
  }
}

/**
 * @param {string} name
 * @param {string} kind
 * @returns {string}
 */
function addOnDescription(name, kind) {
  switch (kind) {
    case "option":
      return `The ${name} add-on's options, with what each one controls.`;
    case "permission":
      return `The permissions the ${name} add-on adds, with the values and ID of each one.`;
    case "criteria":
      return `The user and page criteria the ${name} add-on adds, with the rule name of each one.`;
    case "bb-code":
      return `The BB codes the ${name} add-on adds, with what each one does and an example.`;
    case "cron":
      return `The cron entries the ${name} add-on adds, and when each one runs.`;
    case "widget":
      return `The widget definitions the ${name} add-on adds, and what a widget of each kind shows.`;
    case "style-property":
      return `The style property groups the ${name} add-on adds, and what each group controls.`;
    case "template-function":
    case "template-filter":
    case "template-tag":
      return `The template syntax the ${name} add-on adds, with its arguments.`;
    case "cli":
      return `The command line commands the ${name} add-on adds, with their arguments and options.`;
    default:
      return `The ${(lookup(KINDS, kind) ?? fail(kind)).noun} the ${name} add-on adds.`;
  }
}

/**
 * Splits the core reference pages in `SPLITS` that hold more than
 * `SPLIT_LIMIT` items: each becomes the landing page of a folder of the same
 * name, and its items move to one page for each group.
 *
 * @param {Draft[]} drafts
 * @param {ReferenceData} data
 * @returns {Draft[]}
 */
export function splitLargePages(drafts, data) {
  return drafts.flatMap((draft) => {
    const split = lookup(SPLITS, draft.path);
    if (!split || draft.covers.length <= SPLIT_LIMIT) {
      return [draft];
    }

    const folder = draft.path.replace(/\.md$/, "");
    /** @type {{ group: SplitGroup, ids: string[] }[]} */
    const groups = [];
    if (split.range) {
      for (const range of alphabetRanges(draft.covers)) {
        groups.push({
          group: split.range(range.from, range.to),
          ids: range.ids,
        });
      }
    } else {
      const groupOf = split.groupOf ?? fail(draft.path);
      for (const group of split.groups ?? []) {
        groups.push({ group, ids: [] });
      }
      for (const id of draft.covers) {
        const slug = groupOf(id, data);
        const entry = groups.find((candidate) => candidate.group.slug === slug);
        if (!entry) {
          throw new Error(`no group ${slug} on ${draft.path} for ${id}`);
        }
        entry.ids.push(id);
      }
    }

    return [
      {
        ...draft,
        path: `${folder}/index.md`,
        type: "explanation",
        section: sectionOf(`${folder}/index.md`),
        covers: [],
        order: [...draft.order, 0],
      },
      ...groups
        .filter((entry) => entry.ids.length)
        .map((entry, index) => ({
          path: `${folder}/${entry.group.slug}.md`,
          title: entry.group.title,
          description: entry.group.description,
          type: "reference",
          section: sectionOf(`${folder}/${entry.group.slug}.md`),
          covers: entry.ids,
          batch: "",
          order: [...draft.order, 1, index],
        })),
    ];
  });
}

/**
 * Splits ids into ranges of the alphabet, by the first letter of each name
 * (the part after the last colon), with about the same number in each and
 * as few ranges as keep each one within `SPLIT_LIMIT`.
 *
 * @param {string[]} ids
 * @returns {{ from: string, to: string, ids: string[] }[]}
 */
export function alphabetRanges(ids) {
  const letterOf = (/** @type {string} */ id) => {
    const letter = (id.split(":").at(-1) ?? "").charAt(0).toLowerCase();
    return /[a-z]/.test(letter) ? letter : "a";
  };
  const sorted = [...ids].sort((a, b) =>
    letterOf(a).localeCompare(letterOf(b)),
  );
  const letters = [...new Set(sorted.map(letterOf))];
  const count = Math.ceil(sorted.length / SPLIT_LIMIT);

  // Running totals at the end of each letter
  /** @type {number[]} */
  const totals = [];
  let total = 0;
  for (const letter of letters) {
    total += sorted.filter((id) => letterOf(id) === letter).length;
    totals.push(total);
  }

  // The letter each range ends with: the one whose total is nearest the
  // range's share of the ids
  /** @type {number[]} */
  const ends = [];
  for (let range = 1; range < count; range++) {
    const target = (range * sorted.length) / count;
    let best = -1;
    totals.forEach((value, index) => {
      if (index <= (ends.at(-1) ?? -1) || index >= letters.length - 1) {
        return;
      }
      if (
        best === -1 ||
        Math.abs(value - target) < Math.abs((totals[best] ?? 0) - target)
      ) {
        best = index;
      }
    });
    if (best !== -1) {
      ends.push(best);
    }
  }
  ends.push(letters.length - 1);

  /** @type {{ from: string, to: string, ids: string[] }[]} */
  const ranges = [];
  let start = 0;
  ends.forEach((end, index) => {
    const own = letters.slice(start, end + 1);
    const next = letters[end + 1];
    ranges.push({
      from: index === 0 ? "a" : (own[0] ?? "a"),
      to: next ? String.fromCharCode(next.charCodeAt(0) - 1) : "z",
      ids: sorted.filter((id) => own.includes(letterOf(id))),
    });
    start = end + 1;
  });
  return ranges;
}

/**
 * Homes each admin navigation entry and route on the curated page whose
 * covered items list it in `related`: the first such page with the item's
 * audience, else the first such page, except where `HOMES` names another.
 * Items no curated page lists go to the
 * "Admin control panel pages" and "Board URLs" reference pages.
 *
 * @param {Page[]} pages Curated pages, in plan order.
 * @param {Item[]} inventory
 * @returns {{ linked: Map<string, string[]>, unlisted: Item[] }} Ids to add
 * to each page, by path, and the items no curated page lists.
 */
export function homeLinkedItems(pages, inventory) {
  /** @type {Map<string, number>} */
  const pageOf = new Map();
  pages.forEach((page, index) => {
    for (const id of page.covers) {
      pageOf.set(id, index);
    }
  });

  const indexOfPath = new Map(pages.map((page, index) => [page.path, index]));

  /** @type {Map<string, Set<number>>} Linked id to the pages listing it. */
  const candidates = new Map();
  for (const item of inventory) {
    const index = pageOf.get(item.id);
    if (!item.curated || index === undefined) {
      continue;
    }
    for (const id of item.related ?? []) {
      candidates.set(id, (candidates.get(id) ?? new Set()).add(index));
    }
  }

  /** @type {Map<string, string[]>} */
  const linked = new Map();
  /** @type {Item[]} */
  const unlisted = [];
  for (const item of inventory) {
    if (item.curated || !LINKED_KINDS.has(item.kind)) {
      continue;
    }
    const indexes = [...(candidates.get(item.id) ?? [])].sort((a, b) => a - b);
    const chosen = lookup(HOMES, item.id);
    const index =
      (chosen === undefined ? undefined : indexOfPath.get(chosen)) ??
      indexes.find(
        (i) => areaOf(pages[i]?.path ?? "") === audienceArea(item),
      ) ??
      indexes.at(0);
    const home = index === undefined ? undefined : pages[index];
    if (home) {
      linked.set(home.path, [...(linked.get(home.path) ?? []), item.id]);
    } else {
      unlisted.push(item);
    }
  }

  return { linked, unlisted };
}

/**
 * @param {Item} item
 * @returns {"manual" | "devs"}
 */
function audienceArea(item) {
  return item.audience === "devs" ? "devs" : "manual";
}

/**
 * The reference pages for admin navigation entries and routes that no curated
 * page lists.
 *
 * @param {Item[]} unlisted
 * @returns {Draft[]}
 */
export function planUnlistedPages(unlisted) {
  /** @type {Map<string, Draft>} */
  const pages = new Map();
  for (const item of unlisted) {
    const area = audienceArea(item);
    const name =
      item.kind === "route"
        ? area === "devs"
          ? "routes"
          : "board-urls"
        : "admin-control-panel-pages";
    const pagePath = `docs/${area}/reference/${name}.md`;
    const fixed = lookup(FIXED, pagePath) ?? fail(pagePath);
    const draft = pages.get(pagePath) ?? {
      path: pagePath,
      title: fixed.title,
      description: fixed.description,
      type: "reference",
      section: sectionOf(pagePath),
      covers: [],
      batch: "",
      order: [fixed.order],
    };
    draft.covers.push(item.id);
    pages.set(pagePath, draft);
  }
  return [...pages.values()];
}

/**
 * Orders pages as the sidebar shows them: depth first, each folder's landing
 * page first, then pages and folders in the order they first appear, except
 * where `FOLDER_ORDER` says otherwise.
 *
 * @template {{ path: string }} T
 * @param {T[]} pages
 * @returns {T[]}
 */
export function orderPages(pages) {
  /**
   * @typedef {{ name: string, page?: T, children: Map<string, Folder> }} Folder
   */
  /** @type {Folder} */
  const root = { name: "", children: new Map() };

  for (const page of pages) {
    let node = root;
    for (const part of page.path.split("/")) {
      let child = node.children.get(part);
      if (!child) {
        child = { name: part, children: new Map() };
        node.children.set(part, child);
      }
      node = child;
    }
    node.page = page;
  }

  /** @type {T[]} */
  const ordered = [];

  /**
   * @param {Folder} node
   * @param {string} folder
   */
  const visit = (node, folder) => {
    if (node.page) {
      ordered.push(node.page);
    }
    const fixed = lookup(FOLDER_ORDER, folder) ?? [];
    const rank = (/** @type {string} */ name) => {
      if (name === "index.md") {
        return -1;
      }
      const index = fixed.indexOf(name);
      return index === -1 ? fixed.length : index;
    };
    const children = [...node.children.values()]
      .map((child, index) => ({ child, index }))
      .sort(
        (a, b) => rank(a.child.name) - rank(b.child.name) || a.index - b.index,
      );
    for (const { child } of children) {
      visit(child, folder ? `${folder}/${child.name}` : child.name);
    }
  };
  visit(root, "");

  return ordered;
}

/**
 * Gives every reference page a batch, `reference-NN`: the pages of each
 * folder together, at most `BATCH_SIZE` to a batch.
 *
 * @param {Page[]} pages Reference pages, in plan order.
 */
export function batchReferencePages(pages) {
  /** @type {Map<string, Page[]>} */
  const folders = new Map();
  for (const page of pages) {
    const folder = path.posix.dirname(page.path);
    folders.set(folder, [...(folders.get(folder) ?? []), page]);
  }

  let batch = 0;
  for (const folderPages of folders.values()) {
    folderPages.forEach((page, index) => {
      if (index % BATCH_SIZE === 0) {
        batch++;
      }
      page.batch = `reference-${String(batch).padStart(2, "0")}`;
    });
  }
}

/**
 * Builds the whole plan from the curated pages: strips every generated id and
 * reference page, plans them again, orders the pages and fills `url` and
 * `replaces`. A page replaces the old URLs the map sends to it, and the old
 * URL it's still served at, so its writer knows which old pages to draw on.
 *
 * @param {object} input
 * @param {Page[]} input.pages The current plan's pages.
 * @param {Item[]} input.inventory
 * @param {ReferenceData} input.data
 * @param {Record<string, string>} input.oldUrlMap Old URL to page path.
 * @param {string[]} [input.oldUrls] Every old URL.
 * @returns {Page[]}
 */
export function planPages({ pages, inventory, data, oldUrlMap, oldUrls = [] }) {
  const old = new Set(oldUrls.map((url) => normalizeUrl(url)));
  const generated = new Set(
    inventory.filter((item) => !item.curated).map((item) => item.id),
  );
  // In sidebar order, so "the first page in plan order" doesn't depend on
  // the order of the input
  const curated = orderPages(
    pages
      .filter((page) => !page.batch.startsWith("reference-"))
      .map((page) => ({
        ...page,
        covers: page.covers.filter((id) => !generated.has(id)),
      })),
  );

  const { linked, unlisted } = homeLinkedItems(curated, inventory);
  for (const page of curated) {
    page.covers.push(...(linked.get(page.path) ?? []));
  }

  const drafts = splitLargePages(
    [
      ...planReferenceKinds(
        inventory.filter(
          (item) => !item.curated && REFERENCE_KINDS.has(item.kind),
        ),
        data,
      ),
      ...planUnlistedPages(unlisted),
    ],
    data,
  );
  // Reference pages follow the curated pages of their folder, in their order
  drafts.sort(
    (a, b) =>
      a.path
        .split("/")
        .slice(0, 3)
        .join("/")
        .localeCompare(b.path.split("/").slice(0, 3).join("/")) ||
      compareOrder(a.order, b.order) ||
      a.title.localeCompare(b.title),
  );
  /** @type {Page[]} */
  const reference = drafts.map((draft) => ({
    path: draft.path,
    title: draft.title,
    description: draft.description,
    type: draft.type,
    section: draft.section,
    covers: draft.covers,
    batch: draft.batch,
  }));

  const ordered = orderPages([...curated, ...reference]);
  batchReferencePages(ordered.filter((page) => reference.includes(page)));

  return ordered.map((page) => ({
    path: page.path,
    url: pageUrl(page.path),
    title: page.title,
    ...(page.sidebarLabel ? { sidebarLabel: page.sidebarLabel } : {}),
    description: page.description ?? "",
    type: page.type,
    section: page.section,
    covers: page.covers,
    // The map can also have the URL the page is served at, or one URL twice,
    // with and without its trailing slash
    replaces: [
      ...new Set([
        ...Object.keys(oldUrlMap)
          .filter((url) => oldUrlMap[url] === page.path)
          .map((url) => normalizeUrl(url)),
        ...[pageUrl(page.path)].filter((url) => old.has(url) && !isKept(url)),
      ]),
    ].sort(),
    batch: page.batch,
  }));
}

/**
 * @param {number[]} a
 * @param {number[]} b
 * @returns {number}
 */
function compareOrder(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = (a[i] ?? -1) - (b[i] ?? -1);
    if (diff) {
      return diff;
    }
  }
  return 0;
}

const PAGE_TYPES = new Set([
  "tutorial",
  "how-to",
  "troubleshooting",
  "explanation",
  "reference",
]);

/** `docs/<area>/<folders>/<name>.md`, lowercase kebab-case. */
const PAGE_PATH =
  /^docs\/(?:manual|devs)\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

/**
 * URLs the site serves without a page under `docs/`, as in
 * `build-redirects.mjs`.
 *
 * @param {string} url
 * @returns {boolean}
 */
function isKept(url) {
  return url === "/" || url === "/search" || /^\/api(\/|$)/.test(url);
}

/**
 * What two titles share when they're too alike to tell apart: the same words,
 * ignoring case and a trailing "s", as in "BB code" and "BB codes".
 *
 * @param {string} title
 * @returns {string}
 */
export function titleKey(title) {
  return title.toLowerCase().replace(/s$/, "");
}

/**
 * Everything wrong with a plan.
 *
 * @param {object} input
 * @param {Page[]} input.pages
 * @param {Item[]} input.inventory
 * @param {string[]} input.oldUrls
 * @param {Record<string, string>} input.oldUrlMap
 * @returns {string[]}
 */
export function checkPlan({ pages, inventory, oldUrls, oldUrlMap }) {
  /** @type {string[]} */
  const problems = [];
  const paths = new Set(pages.map((page) => page.path));

  /** @type {Map<string, string[]>} */
  const homes = new Map();
  /** @type {Map<string, string>} */
  const urls = new Map();
  /** @type {Map<string, number>} */
  const batches = new Map();
  /** @type {Map<string, string>} */
  const titles = new Map();

  for (const page of pages) {
    const where = page.path;
    if (!PAGE_PATH.test(page.path)) {
      problems.push(`${where}: not a lowercase kebab-case .md path`);
    }
    const { dir, name } = path.posix.parse(page.path);
    if (name === path.posix.basename(dir)) {
      problems.push(
        `${where}: named after its folder, so it would be the folder's page`,
      );
    }
    if (!paths.has(`${dir}/index.md`)) {
      problems.push(`${where}: its folder has no index.md`);
    }
    if (!page.title) {
      problems.push(`${where}: no title`);
    } else {
      const key = titleKey(page.title);
      const sameTitle = titles.get(key);
      if (sameTitle) {
        problems.push(`${where}: same title as ${sameTitle}`);
      }
      titles.set(key, page.path);
      if (isTitleTooLong(page)) {
        problems.push(
          `${where}: title is over ${String(TITLE_LIMIT)} characters`,
        );
      }
    }
    if (page.type === "reference" && page.covers.length > SPLIT_LIMIT) {
      problems.push(
        `${where}: covers ${String(page.covers.length)} items, more than ${String(SPLIT_LIMIT)}`,
      );
    }
    if (!page.description) {
      problems.push(`${where}: no description`);
    } else if (page.description.length >= 160) {
      problems.push(`${where}: description is 160 characters or more`);
    }
    if (!PAGE_TYPES.has(page.type)) {
      problems.push(
        `${where}: type ${JSON.stringify(page.type)} isn't a page type`,
      );
    }
    if (!/^[a-z]+-\d{2}$/.test(page.batch)) {
      problems.push(
        `${where}: batch ${JSON.stringify(page.batch)} isn't <area>-<nn>`,
      );
    }
    batches.set(page.batch, (batches.get(page.batch) ?? 0) + 1);

    const url = page.url ?? pageUrl(page.path);
    const other = urls.get(url);
    if (other) {
      problems.push(`${where}: same URL as ${other}`);
    }
    urls.set(url, page.path);

    for (const id of page.covers) {
      homes.set(id, [...(homes.get(id) ?? []), page.path]);
    }
  }

  for (const [batch, size] of batches) {
    if (size > BATCH_SIZE) {
      problems.push(
        `batch ${batch}: ${String(size)} pages, more than ${String(BATCH_SIZE)}`,
      );
    }
  }

  const ids = new Set(inventory.map((item) => item.id));
  for (const id of ids) {
    const pagesFor = homes.get(id) ?? [];
    if (!pagesFor.length) {
      problems.push(`${id}: no page covers it`);
    } else if (pagesFor.length > 1) {
      problems.push(`${id}: covered by ${pagesFor.join(", ")}`);
    }
  }
  for (const id of homes.keys()) {
    if (!ids.has(id)) {
      problems.push(`${id}: covered, but not in the inventory`);
    }
  }

  const old = new Set(oldUrls.map((url) => normalizeUrl(url)));
  for (const [url, target] of Object.entries(oldUrlMap)) {
    if (!old.has(normalizeUrl(url))) {
      problems.push(`old URL map: ${url} isn't in data/old-urls.txt`);
    }
    if (!paths.has(target)) {
      problems.push(
        `old URL map: ${url} goes to ${target}, which isn't planned`,
      );
    }
    if (urls.has(normalizeUrl(url))) {
      problems.push(
        `old URL map: ${url} is served by ${urls.get(normalizeUrl(url)) ?? ""}, so it needs no entry`,
      );
    }
  }
  const mapped = new Set(
    Object.keys(oldUrlMap).map((url) => normalizeUrl(url)),
  );
  for (const url of old) {
    if (!isKept(url) && !urls.has(url) && !mapped.has(url)) {
      problems.push(`old URL ${url}: no page serves or replaces it`);
    }
  }

  // Each old URL is in exactly one page's `replaces`
  /** @type {Map<string, string[]>} */
  const replacedBy = new Map();
  for (const page of pages) {
    for (const url of page.replaces ?? []) {
      replacedBy.set(url, [...(replacedBy.get(url) ?? []), page.path]);
    }
  }
  for (const [url, by] of replacedBy) {
    if (by.length > 1) {
      problems.push(`old URL ${url}: replaced by ${by.join(", ")}`);
    }
    if (!old.has(url)) {
      problems.push(
        `old URL ${url}: in replaces, but not in data/old-urls.txt`,
      );
    }
  }
  for (const url of old) {
    if (!isKept(url) && !replacedBy.has(url)) {
      problems.push(`old URL ${url}: in no page's replaces`);
    }
  }

  return problems;
}

/** @param {string[]} args */
function main(args) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const { values } = parseArgs({
    args,
    options: {
      plan: { type: "string", default: path.join(root, "data/page-plan.json") },
    },
  });

  /**
   * @param {string} file
   * @returns {unknown}
   */
  const readJson = (file) =>
    /** @type {unknown} */ (
      JSON.parse(readFileSync(path.join(root, file), "utf8"))
    );

  /** @type {unknown} */
  const planJson = JSON.parse(readFileSync(values.plan, "utf8"));
  const plan = /** @type {{ pages: Page[] }} */ (planJson);
  const inventory = /** @type {{ items: Item[] }} */ (
    readJson("data/inventory/2.3.json")
  ).items;
  const data = readReferenceData((name) => readJson(`data/2.3/${name}.json`));
  const oldUrlMap = /** @type {Record<string, string>} */ (
    readJson("data/old-url-map.json")
  );
  const oldUrls = readFileSync(path.join(root, "data/old-urls.txt"), "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const pages = planPages({
    pages: plan.pages,
    inventory,
    data,
    oldUrlMap,
    oldUrls,
  });
  writeFileSync(values.plan, `${JSON.stringify({ pages }, null, 2)}\n`);

  const reference = pages.filter((page) => page.batch.startsWith("reference-"));
  console.log(
    [
      `Planned ${String(pages.length)} pages (${String(reference.length)} reference pages)`,
      `  covering ${String(new Set(pages.flatMap((page) => page.covers)).size)} of ${String(inventory.length)} inventory items`,
      `  replacing ${String(pages.reduce((count, page) => count + page.replaces.length, 0))} old URLs`,
    ].join("\n"),
  );

  const problems = checkPlan({ pages, inventory, oldUrls, oldUrlMap });
  for (const problem of problems) {
    console.log(problem);
  }
  if (problems.length) {
    process.exitCode = 1;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
