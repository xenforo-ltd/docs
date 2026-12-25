// Builds `data/inventory/2.3.json`, the list of everything the docs must cover,
// from the generated reference data and the curated items:
// node scripts/build-inventory.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** @typedef {"manual" | "devs"} Audience */

/**
 * @typedef {object} CuratedItem
 * @property {string} id
 * @property {string} kind
 * @property {string} addOn
 * @property {string} title
 * @property {string} description
 * @property {Audience} audience
 * @property {string | null} cloud
 * @property {string[]} related
 */

/**
 * @typedef {object} InventoryItem
 * @property {string} id
 * @property {string} kind
 * @property {string} addOn
 * @property {string} title
 * @property {string | null} description
 * @property {Audience} audience
 * @property {string | null} cloud
 * @property {boolean} newSince2314
 * @property {boolean} curated
 * @property {string[]} [related]
 */

/**
 * @typedef {object} Inventory
 * @property {unknown} source
 * @property {InventoryItem[]} items
 */

/**
 * @typedef {object} GeneratedItem
 * @property {string} id
 * @property {string} addOn
 * @property {string} nativeId
 * @property {string} title
 * @property {string | null} description
 * @property {boolean} newSince2314
 * @property {boolean} [developmentOnly]
 * @property {boolean} [debugOnly]
 * @property {string} [command]
 * @property {string | null} [link]
 * @property {string | null} [parent] An admin navigation entry's parent.
 */

const DEVELOPER_COMMAND = /^xf-(?:addon|dev|make):/;

const manual = () => /** @type {const} */ ("manual");

/**
 * The audience of each generated kind.
 *
 * @type {Partial<Record<string, (item: GeneratedItem) => Audience>>}
 */
const GENERATED_KINDS = {
  "acp-navigation": (item) =>
    item.developmentOnly || item.debugOnly ? "devs" : "manual",
  "bb-code": manual,
  cli: (item) =>
    DEVELOPER_COMMAND.test(item.command ?? "") ? "devs" : "manual",
  "code-event": () => "devs",
  criteria: manual,
  cron: manual,
  "entity-column-type": () => "devs",
  option: manual,
  permission: manual,
  route: manual,
  "style-property": manual,
  "template-filter": manual,
  "template-function": manual,
  "template-tag": manual,
  widget: manual,
};

const CURATED_KINDS = new Set([
  "acp-task",
  "concept",
  "config",
  "customer-area",
  "extension-point",
  "feature",
  "mod-action",
  "requirement",
  "troubleshooting",
]);

/**
 * @param {string} a
 * @param {string} b
 */
const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

/**
 * @param {string} file
 * @returns {unknown}
 */
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

/**
 * Routes other than public and admin pages (the REST API's) are left out; the
 * API reference covers them.
 *
 * @param {string} kind
 * @param {GeneratedItem} item
 */
const isCovered = (kind, item) =>
  kind !== "route" || /^(?:admin|public):/.test(item.nativeId);

// Developer-only admin pages, for routes no navigation entry links to.
const DEVELOPER_PAGES = [
  "admin-navigation",
  "api-scopes",
  "class-extensions",
  "code-events",
  "content-types",
  "development",
  "permission-definitions",
  "routes",
  "widgets/definitions",
  "widgets/positions",
];

/**
 * @param {string} page A route or navigation link, e.g. `widgets/positions`.
 * @param {string} prefix
 */
const isWithin = (page, prefix) =>
  page === prefix || page.startsWith(`${prefix}/`);

/**
 * The audience of an admin route is that of the navigation entry with the
 * longest link leading to it.
 *
 * @param {GeneratedItem} route
 * @param {GeneratedItem[]} navigation
 * @returns {Audience}
 */
function adminRouteAudience(route, navigation) {
  const page = route.nativeId.slice("admin:".length);
  const matches = navigation
    .map((entry) => ({ entry, link: (entry.link ?? "").replace(/\/$/, "") }))
    .filter(({ link }) => link && isWithin(page, link));

  if (matches.length === 0) {
    return DEVELOPER_PAGES.some((prefix) => isWithin(page, prefix))
      ? "devs"
      : "manual";
  }

  const longest = Math.max(...matches.map(({ link }) => link.length));
  return matches.some(
    ({ entry, link }) =>
      link.length === longest && !entry.developmentOnly && !entry.debugOnly,
  )
    ? "manual"
    : "devs";
}

/**
 * The audience of an admin navigation entry: devs when it, or any entry
 * above it, shows only in development or debug mode.
 *
 * @param {GeneratedItem} entry
 * @param {GeneratedItem[]} navigation
 * @returns {Audience}
 */
function navigationAudience(entry, navigation) {
  const byNativeId = new Map(navigation.map((item) => [item.nativeId, item]));
  const seen = new Set();
  for (
    let current = /** @type {GeneratedItem | undefined} */ (entry);
    current && !seen.has(current);
    current = current.parent ? byNativeId.get(current.parent) : undefined
  ) {
    if (current.developmentOnly || current.debugOnly) {
      return "devs";
    }
    seen.add(current);
  }
  return "manual";
}

/**
 * @param {string} dataDir
 * @returns {InventoryItem[]}
 */
function generatedItems(dataDir) {
  const files = readdirSync(dataDir)
    .filter((file) => file.endsWith(".json") && file !== "source.json")
    .sort(compare)
    .map((file) => ({
      file,
      .../** @type {{ kind: string, items: GeneratedItem[] }} */ (
        readJson(path.join(dataDir, file))
      ),
    }));
  const navigation = files
    .filter(({ kind }) => kind === "acp-navigation")
    .flatMap(({ items }) => items);

  return files.flatMap(({ file, kind, items }) => {
    const audience = GENERATED_KINDS[kind];
    if (!audience) {
      throw new Error(`${file}: unknown kind ${kind}`);
    }

    return items
      .filter((item) => isCovered(kind, item))
      .map((item) => ({
        id: item.id,
        kind,
        addOn: item.addOn,
        title: item.title,
        description: item.description,
        audience:
          kind === "route" && item.nativeId.startsWith("admin:")
            ? adminRouteAudience(item, navigation)
            : kind === "acp-navigation"
              ? navigationAudience(item, navigation)
              : audience(item),
        cloud: null,
        newSince2314: item.newSince2314,
        curated: false,
      }));
  });
}

/**
 * @param {unknown} value
 * @returns {value is string}
 */
const isText = (value) => typeof value === "string" && value.trim() !== "";

/**
 * @param {Partial<Record<keyof CuratedItem, unknown>>} item
 * @param {number} index
 * @returns {InventoryItem}
 */
function curatedItem(item, index) {
  const { id, kind, addOn, title, description, audience, cloud, related } =
    item;
  const name = isText(id) ? id : `Curated item ${String(index)}`;
  /** @param {string} problem */
  const fail = (problem) => new Error(`${name}: ${problem}`);

  if (!isText(id)) throw fail("id must be a non-empty string");
  if (!isText(kind)) throw fail("kind must be a non-empty string");
  if (!isText(addOn)) throw fail("addOn must be a non-empty string");
  if (!isText(title)) throw fail("title must be a non-empty string");
  if (!isText(description)) {
    throw fail("description must be a non-empty string");
  }
  if (!isText(audience)) throw fail("audience must be a non-empty string");
  if (cloud !== null && !isText(cloud)) {
    throw fail("cloud must be a non-empty string or null");
  }
  if (!Array.isArray(related) || !related.every(isText)) {
    throw fail("related must be an array of ids");
  }
  if (!CURATED_KINDS.has(kind)) throw fail(`unknown kind ${kind}`);
  if (audience !== "manual" && audience !== "devs") {
    throw fail(`unknown audience ${audience}`);
  }

  return {
    id,
    kind,
    addOn,
    title,
    description,
    audience: kind === "extension-point" ? "devs" : audience,
    cloud,
    newSince2314: false,
    curated: true,
    related,
  };
}

/**
 * @param {string} dataDir The generated reference data, e.g. `data/2.3`.
 * @param {string} curatedPath A JSON array of curated items.
 * @param {string} [cloudNotesPath] A JSON object of generated item id to note.
 * @returns {Inventory}
 */
export function buildInventory(dataDir, curatedPath, cloudNotesPath) {
  const curated = readJson(curatedPath);
  if (!Array.isArray(curated)) {
    throw new Error(`${curatedPath}: expected an array of items`);
  }

  const items = [...generatedItems(dataDir), ...curated.map(curatedItem)];
  /** @type {Map<string, InventoryItem>} */
  const byId = new Map();
  for (const item of items) {
    if (byId.has(item.id)) {
      throw new Error(`Duplicate id ${item.id}`);
    }
    byId.set(item.id, item);
  }

  for (const item of items) {
    const missing = item.related?.find((id) => !byId.has(id));
    if (missing) {
      throw new Error(`${item.id}: related id ${missing} does not exist`);
    }
  }

  const notes = cloudNotesPath
    ? /** @type {Record<string, unknown>} */ (readJson(cloudNotesPath))
    : {};
  for (const [id, note] of Object.entries(notes)) {
    const item = byId.get(id);
    if (!item || item.curated) {
      throw new Error(`Cloud note for ${id}: no generated item has this id`);
    }
    if (!isText(note)) {
      throw new Error(`Cloud note for ${id}: must be a non-empty string`);
    }
    item.cloud = note;
  }

  return {
    source: readJson(path.join(dataDir, "source.json")),
    items: items.sort((a, b) => compare(a.id, b.id)),
  };
}

/** @param {Inventory} inventory */
export const serializeInventory = (inventory) =>
  `${JSON.stringify(inventory, null, 2)}\n`;

if (import.meta.main) {
  const data = fileURLToPath(new URL("../data/", import.meta.url));
  const cloudNotes = path.join(data, "inventory/cloud-notes.json");
  const inventory = buildInventory(
    path.join(data, "2.3"),
    path.join(data, "inventory/curated.json"),
    existsSync(cloudNotes) ? cloudNotes : undefined,
  );
  writeFileSync(
    path.join(data, "inventory/2.3.json"),
    serializeInventory(inventory),
  );
  console.log(
    `Wrote ${String(inventory.items.length)} items to data/inventory/2.3.json`,
  );
}
