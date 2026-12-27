// What the pages know about each other: which page each item is on, and which
// task pages use it.
import path from "node:path";

import { link, plain, strong } from "./markdown.mjs";

/**
 * @typedef {import("./markdown.mjs").Phrasing} Phrasing
 */

/**
 * @typedef {object} Page
 * @property {string} path Such as `docs/manual/reference/criteria.md`.
 * @property {string} title
 * @property {string} description
 * @property {string} type
 * @property {string[]} covers
 * @property {string[]} replaces
 * @property {string} [sidebarLabel]
 * @property {string} batch
 */

/**
 * An item from `data/2.3/`. The fields its kind adds are read through the
 * types in `kinds.mjs`.
 *
 * @typedef {object} Item
 * @property {string} id Such as `option:XF:boardTitle`.
 * @property {string} addOn
 * @property {string} nativeId
 * @property {string} title
 * @property {string | null} description
 * @property {boolean} newSince2314
 */

/**
 * @typedef {object} Reference
 * @property {string} kind
 * @property {Item[]} items
 * @property {Record<string, string>} [groupTitles]
 * @property {string[]} [debugOnlyGroups]
 * @property {{ name: string, parents: string[] }[]} [nestedTags]
 */

/**
 * @typedef {object} InventoryItem
 * @property {string} id
 * @property {boolean} curated
 * @property {string} [audience]
 * @property {string[]} [related]
 */

/**
 * @typedef {object} Data
 * @property {Page[]} pages In plan order.
 * @property {Reference[]} references
 * @property {InventoryItem[]} inventory
 * @property {string} version The XenForo version the data is from.
 */

/** @type {Record<string, string>} */
const ADD_ON_NAMES = {
  XFMG: "Media Gallery",
  XFRM: "Resource Manager",
  XFES: "Enhanced Search",
  XF301VB: "Redirects for vBulletin",
};

/**
 * @param {string} addOn
 * @returns {string}
 */
export const addOnName = (addOn) =>
  Object.hasOwn(ADD_ON_NAMES, addOn) ? ADD_ON_NAMES[addOn] : addOn;

/** The manual's pages that developers and style designers use as well. */
const FOR_BUILDERS =
  /^docs\/manual\/reference\/(?:commands\/xf-designer|options\/debug|templates\/.*)\.md$/u;

/**
 * @param {Page} page
 * @param {Page} task
 * @returns {boolean} Whether a task is for the people who read the page. The
 *   manual's readers run a board, so guides to building add-ons don't help them.
 */
export const suits = (page, task) =>
  !page.path.startsWith("docs/manual/") ||
  !task.path.startsWith("docs/devs/") ||
  FOR_BUILDERS.test(page.path);

/**
 * @param {string} from The path of the page the link is on.
 * @param {string} to
 * @returns {string} A relative file link.
 */
export function relativeLink(from, to) {
  const relative = path.posix.relative(path.posix.dirname(from), to);
  return relative.startsWith(".") ? relative : `./${relative}`;
}

export class Context {
  /** @param {Data} data */
  constructor(data) {
    this.pages = data.pages;
    this.version = data.version;

    /** @type {Map<string, Reference>} By kind. */
    this.references = new Map(data.references.map((r) => [r.kind, r]));
    /** @type {Map<string, Item>} */
    this.items = new Map(
      data.references.flatMap((r) => r.items.map((item) => [item.id, item])),
    );
    /** @type {Map<string, Page>} */
    this.byPath = new Map(data.pages.map((page) => [page.path, page]));
    /** @type {Map<string, Page>} The page each item is on, by item id. */
    this.home = new Map(
      data.pages.flatMap((page) => page.covers.map((id) => [id, page])),
    );

    /** @type {Set<string>} The items only add-on developers see. */
    this.forDevelopers = new Set(
      data.inventory
        .filter(({ audience }) => audience === "devs")
        .map(({ id }) => id),
    );

    /** @type {Map<string, Set<Page>>} The pages of the tasks that use an item. */
    this.usage = new Map();
    /** @type {Map<Page, Set<string>>} The items a page's tasks use. */
    this.uses = new Map();
    for (const { id, curated, related } of data.inventory) {
      const page = this.home.get(id);
      if (!curated || !page) {
        continue;
      }
      for (const target of related ?? []) {
        this.usage.set(target, (this.usage.get(target) ?? new Set()).add(page));
        this.uses.set(page, (this.uses.get(page) ?? new Set()).add(target));
      }
    }
  }

  /**
   * @param {string} kind
   * @returns {Reference}
   */
  reference(kind) {
    const reference = this.references.get(kind);
    if (!reference) {
      throw new Error(`No reference data for ${kind}`);
    }
    return reference;
  }

  /**
   * @param {string} id
   * @returns {Item}
   */
  item(id) {
    const item = this.items.get(id);
    if (!item) {
      throw new Error(`${id} isn't in the reference data`);
    }
    return item;
  }

  /**
   * @param {string} pagePath
   * @returns {Page}
   */
  page(pagePath) {
    const page = this.byPath.get(pagePath);
    if (!page) {
      throw new Error(`${pagePath} isn't in the page plan`);
    }
    return page;
  }

  /**
   * A link to a page, with its title as the text.
   *
   * @param {Page} from
   * @param {Page} to
   * @returns {Phrasing}
   */
  linkTo(from, to) {
    return link(relativeLink(from.path, to.path), to.title);
  }

  /**
   * The task pages that use an item, those with the fewest items first, as
   * they're the most specific to it.
   *
   * @param {Page} page The page the item is on.
   * @param {string} id
   * @param {number} [limit]
   * @returns {Page[]}
   */
  tasks(page, id, limit = 3) {
    const size = (/** @type {Page} */ p) => this.uses.get(p)?.size ?? 0;
    return [...(this.usage.get(id) ?? [])]
      .filter((task) => task !== page && suits(page, task))
      .sort(
        (a, b) =>
          size(a) - size(b) || this.pages.indexOf(a) - this.pages.indexOf(b),
      )
      .slice(0, limit);
  }

  /**
   * The task pages that use a page's items, those that use the most first.
   *
   * @param {Page} page
   * @param {number} limit
   * @returns {Page[]}
   */
  relatedTasks(page, limit) {
    /** @type {Map<Page, number>} */
    const counts = new Map();
    for (const id of page.covers) {
      for (const task of this.usage.get(id) ?? []) {
        counts.set(task, (counts.get(task) ?? 0) + 1);
      }
    }
    counts.delete(page);
    return [...counts]
      .filter(([task]) => suits(page, task))
      .sort(
        ([a, countA], [b, countB]) =>
          countB - countA || this.pages.indexOf(a) - this.pages.indexOf(b),
      )
      .slice(0, limit)
      .map(([task]) => task);
  }

  /**
   * Turns a link in a phrase into one that works here. Links into the admin
   * control panel become the path a reader takes there.
   *
   * @param {Page} page The page the text is on.
   * @returns {import("./markdown.mjs").ResolveLink}
   */
  linkResolver(page) {
    return (href, content, before) => {
      const words = plain(content);
      const vague = /^(?:here|more info\.*)$/iu.test(words);

      if (/^https?:/u.test(href)) {
        return [
          link(
            href,
            vague ? new URL(href).hostname.replace(/^www\./u, "") : content,
          ),
        ];
      }

      const option = /^admin\.php\?options\/(\w+)\/view/u.exec(href)?.[1];
      const target = option ? this.home.get(`option:XF:${option}`) : undefined;
      if (option && target) {
        const file =
          target === page ? "" : relativeLink(page.path, target.path);
        return [link(`${file}#${option}`, content)];
      }

      const route = /^admin\.php\?([^#]*?)\/?(?:#.*)?$/u.exec(href)?.[1];
      const entry =
        route === undefined
          ? undefined
          : /** @type {({ link: string | null, path: string[] } & Item)[]} */ (
              this.reference("acp-navigation").items
            ).find((item) => item.link === route);
      if (!entry) {
        return content;
      }
      const menu = strong(entry.path.join(" > "));
      if (vague) {
        return [{ type: "text", value: "at " }, menu];
      }
      const inBrackets = before.lastIndexOf("(") > before.lastIndexOf(")");
      return inBrackets
        ? [...content, { type: "text", value: ", " }, menu]
        : [
            ...content,
            { type: "text", value: " (" },
            menu,
            { type: "text", value: ")" },
          ];
    };
  }
}
