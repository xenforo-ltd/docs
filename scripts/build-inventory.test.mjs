import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";

import { buildInventory, serializeInventory } from "./build-inventory.mjs";

/**
 * @param {string} kind
 * @param {string} nativeId
 * @param {object} [extra]
 */
const generated = (kind, nativeId, extra = {}) => ({
  id: `${kind}:XF:${nativeId}`,
  addOn: "XF",
  nativeId,
  title: nativeId,
  description: null,
  newSince2314: false,
  ...extra,
});

/**
 * @param {string} nativeId
 * @param {string} link
 * @param {object} [flags]
 */
const nav = (nativeId, link, flags = {}) =>
  generated("acp-navigation", nativeId, {
    link,
    developmentOnly: false,
    debugOnly: false,
    ...flags,
  });

/** @param {Record<string, unknown>} [overrides] */
const curatedItem = (overrides = {}) => ({
  id: "feature:XF:thread-tags",
  kind: "feature",
  addOn: "XF",
  title: "Thread tags",
  description: "Add tags to a thread.",
  audience: "manual",
  cloud: null,
  related: [],
  ...overrides,
});

const source = { repo: "example/repo", version: "2.3.0" };

const FIXTURE = {
  options: [
    "option",
    [generated("option", "boardTitle", { newSince2314: true })],
  ],
  permissions: ["permission", [generated("permission", "general.view")]],
  "acp-navigation": [
    "acp-navigation",
    [
      nav("users", "users"),
      nav("routes", "routes", { developmentOnly: true }),
      nav("debug", "debug", { debugOnly: true }),
      nav("advertising", "advertising"),
      nav("positions", "advertising/positions/", { developmentOnly: true }),
      nav("permissionDefinitions", "permission-definitions", {
        developmentOnly: true,
      }),
      nav("devHeading", "", { parent: "routes" }),
    ],
  ],
  "bb-codes": ["bb-code", [generated("bb-code", "b")]],
  criteria: ["criteria", [generated("criteria", "user")]],
  "style-properties": [
    "style-property",
    [generated("style-property", "basic")],
  ],
  cron: ["cron", [generated("cron", "cleanUp")]],
  widgets: ["widget", [generated("widget", "online")]],
  routes: [
    "route",
    [
      generated("route", "public:account"),
      generated("route", "admin:users"),
      generated("route", "api:users"),
      ...[
        "admin:routes",
        "admin:routes-other",
        "admin:advertising",
        "admin:advertising/positions",
        "admin:permission-definitions/permissions",
        "admin:api-scopes",
        "admin:widgets",
        "admin:widgets/positions",
        "public:routes",
      ].map((id) => generated("route", id)),
    ],
  ],
  "code-events": ["code-event", [generated("code-event", "app_setup")]],
  "template-functions": [
    "template-function",
    [generated("template-function", "date")],
  ],
  "template-filters": [
    "template-filter",
    [generated("template-filter", "censor")],
  ],
  "template-tags": ["template-tag", [generated("template-tag", "ad")]],
  "entity-column-types": [
    "entity-column-type",
    [generated("entity-column-type", "BINARY")],
  ],
  cli: [
    "cli",
    [
      "xf-dev:export",
      "xf-addon:create",
      "xf-make:entity",
      "xf-designer:export",
      "xf-rebuild:users",
      "xf:upgrade",
    ].map((command) => generated("cli", command, { command })),
  ],
};

describe("buildInventory", () => {
  let dir = "";
  let dataDir = "";
  let count = 0;

  before(async () => {
    dir = await mkdtemp(path.join(tmpdir(), "build-inventory-"));
    dataDir = await mkdtemp(path.join(dir, "data-"));
    await writeFile(path.join(dataDir, "source.json"), JSON.stringify(source));
    for (const [file, [kind, items]] of Object.entries(FIXTURE)) {
      await writeFile(
        path.join(dataDir, `${file}.json`),
        JSON.stringify({ kind, items, missingPhrases: [] }),
      );
    }
  });

  after(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  /**
   * @param {unknown} curated
   * @param {unknown} [cloudNotes]
   */
  async function build(curated = [], cloudNotes) {
    count += 1;
    const curatedPath = path.join(dir, `curated-${String(count)}.json`);
    await writeFile(curatedPath, JSON.stringify(curated));
    if (cloudNotes === undefined) {
      return buildInventory(dataDir, curatedPath);
    }
    const notesPath = path.join(dir, `notes-${String(count)}.json`);
    await writeFile(notesPath, JSON.stringify(cloudNotes));
    return buildInventory(dataDir, curatedPath, notesPath);
  }

  /**
   * @param {Awaited<ReturnType<typeof build>>} inventory
   * @param {string} id
   */
  const find = (inventory, id) => inventory.items.find((i) => i.id === id);

  it("takes the source from source.json", async () => {
    assert.deepEqual((await build()).source, source);
  });

  it("maps generated kinds to the manual", async () => {
    const inventory = await build();
    for (const id of [
      "option:XF:boardTitle",
      "permission:XF:general.view",
      "acp-navigation:XF:users",
      "bb-code:XF:b",
      "criteria:XF:user",
      "style-property:XF:basic",
      "cron:XF:cleanUp",
      "widget:XF:online",
      "template-function:XF:date",
      "template-filter:XF:censor",
      "template-tag:XF:ad",
      "route:XF:public:account",
      "route:XF:admin:users",
    ]) {
      assert.equal(find(inventory, id)?.audience, "manual", id);
    }
  });

  it("maps code and developer-only navigation to devs", async () => {
    const inventory = await build();
    for (const id of [
      "code-event:XF:app_setup",
      "entity-column-type:XF:BINARY",
      "acp-navigation:XF:routes",
      "acp-navigation:XF:debug",
      // Under a developer-only entry
      "acp-navigation:XF:devHeading",
    ]) {
      assert.equal(find(inventory, id)?.audience, "devs", id);
    }
  });

  it("puts the admin routes of developer-only pages in the devs docs", async () => {
    const inventory = await build();
    const audiences = Object.fromEntries(
      inventory.items
        .filter((i) => i.kind === "route")
        .map((i) => [i.title, i.audience]),
    );
    assert.deepEqual(audiences, {
      "admin:advertising": "manual",
      // Longer navigation links win over shorter ones.
      "admin:advertising/positions": "devs",
      // No navigation entry: from the fixed list.
      "admin:api-scopes": "devs",
      "admin:permission-definitions/permissions": "devs",
      "admin:routes": "devs",
      // Links match whole path segments only.
      "admin:routes-other": "manual",
      "admin:users": "manual",
      "admin:widgets": "manual",
      "admin:widgets/positions": "devs",
      "public:account": "manual",
      "public:routes": "manual",
    });
  });

  it("splits CLI commands by prefix", async () => {
    const inventory = await build();
    const audiences = Object.fromEntries(
      inventory.items
        .filter((i) => i.kind === "cli")
        .map((i) => [i.title, i.audience]),
    );
    assert.deepEqual(audiences, {
      "xf-addon:create": "devs",
      "xf-designer:export": "manual",
      "xf-dev:export": "devs",
      "xf-make:entity": "devs",
      "xf-rebuild:users": "manual",
      "xf:upgrade": "manual",
    });
  });

  it("leaves out routes that are neither public nor admin", async () => {
    assert.equal(find(await build(), "route:XF:api:users"), undefined);
  });

  it("gives generated items the output shape", async () => {
    assert.deepEqual(find(await build(), "option:XF:boardTitle"), {
      id: "option:XF:boardTitle",
      kind: "option",
      addOn: "XF",
      title: "boardTitle",
      description: null,
      audience: "manual",
      cloud: null,
      newSince2314: true,
      curated: false,
    });
  });

  it("adds curated items", async () => {
    const item = curatedItem({
      cloud: "Managed for you.",
      related: ["option:XF:boardTitle"],
    });
    assert.deepEqual(find(await build([item]), item.id), {
      ...item,
      newSince2314: false,
      curated: true,
    });
  });

  it("puts extension points in the developer docs", async () => {
    const item = curatedItem({
      id: "extension-point:XF:class-extensions",
      kind: "extension-point",
      audience: "manual",
    });
    assert.equal(find(await build([item]), item.id)?.audience, "devs");
  });

  it("lets curated items relate to each other", async () => {
    const other = curatedItem({ id: "concept:XF:nodes", kind: "concept" });
    const item = curatedItem({ related: [other.id] });
    const inventory = await build([item, other]);
    assert.deepEqual(find(inventory, item.id)?.related, [other.id]);
    assert.deepEqual(find(inventory, other.id)?.related, []);
  });

  it("fails on an unknown generated kind", async () => {
    const unknownDir = await mkdtemp(path.join(dir, "unknown-"));
    await writeFile(
      path.join(unknownDir, "gadgets.json"),
      JSON.stringify({ kind: "gadget", items: [] }),
    );
    const curatedPath = path.join(unknownDir, "..", "empty.json");
    await writeFile(curatedPath, "[]");
    assert.throws(
      () => buildInventory(unknownDir, curatedPath),
      /gadgets\.json: unknown kind gadget/,
    );
  });

  it("fails on a Cloud note for a curated item", async () => {
    const item = curatedItem();
    await assert.rejects(
      build([item], { [item.id]: "Note." }),
      /Cloud note for feature:XF:thread-tags/,
    );
  });

  it("applies Cloud notes to generated items", async () => {
    const inventory = await build([], {
      "option:XF:boardTitle": "Set in your Cloud account.",
    });
    assert.equal(
      find(inventory, "option:XF:boardTitle")?.cloud,
      "Set in your Cloud account.",
    );
    assert.equal(find(inventory, "cron:XF:cleanUp")?.cloud, null);
  });

  it("fails on an id used by a generated and a curated item", async () => {
    await assert.rejects(
      build([curatedItem({ id: "option:XF:boardTitle" })]),
      /Duplicate id option:XF:boardTitle/,
    );
  });

  it("fails on an id used by two curated items", async () => {
    await assert.rejects(
      build([curatedItem(), curatedItem()]),
      /Duplicate id feature:XF:thread-tags/,
    );
  });

  it("fails on a related id that does not exist", async () => {
    await assert.rejects(
      build([curatedItem({ related: ["option:XF:nope"] })]),
      /feature:XF:thread-tags: related id option:XF:nope does not exist/,
    );
  });

  for (const field of [
    "id",
    "kind",
    "addOn",
    "title",
    "description",
    "audience",
    "cloud",
    "related",
  ]) {
    it(`fails on a curated item without ${field}`, async () => {
      await assert.rejects(
        build([curatedItem({ [field]: undefined })]),
        new RegExp(`: ${field} `),
      );
    });
  }

  it("fails on an unknown curated kind", async () => {
    await assert.rejects(
      build([curatedItem({ kind: "featur" })]),
      /unknown kind featur/,
    );
  });

  it("fails on an unknown curated audience", async () => {
    await assert.rejects(
      build([curatedItem({ audience: "admins" })]),
      /unknown audience admins/,
    );
  });

  it("fails on a Cloud note for an id that does not exist", async () => {
    await assert.rejects(
      build([], { "option:XF:nope": "Note." }),
      /Cloud note for option:XF:nope/,
    );
  });

  it("fails on an empty Cloud note", async () => {
    await assert.rejects(
      build([], { "option:XF:boardTitle": "" }),
      /Cloud note for option:XF:boardTitle/,
    );
  });

  it("sorts by id and serializes deterministically", async () => {
    const a = curatedItem({ id: "concept:XF:a", kind: "concept" });
    const b = curatedItem();
    const first = serializeInventory(await build([b, a]));
    assert.equal(first, serializeInventory(await build([a, b])));
    assert.match(first, /^\{\n {2}"source"[\s\S]*\}\n$/);
    const ids = (await build([b, a])).items.map((i) => i.id);
    assert.deepEqual(ids, [...ids].sort());
  });
});
