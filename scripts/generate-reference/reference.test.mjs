import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import * as acpNavigation from "./acp-navigation.mjs";
import * as bbCodes from "./bb-codes.mjs";
import * as cli from "./cli.mjs";
import * as codeEvents from "./code-events.mjs";
import * as criteria from "./criteria.mjs";
import * as cron from "./cron.mjs";
import * as entityColumnTypes from "./entity-column-types.mjs";
import { ADD_ONS as IN_SCOPE, buildKind, generateReference } from "./index.mjs";
import * as options from "./options.mjs";
import * as permissions from "./permissions.mjs";
import * as routes from "./routes.mjs";
import { fsSource } from "./source.mjs";
import * as styleProperties from "./style-properties.mjs";
import * as templateFilters from "./template-filters.mjs";
import * as templateFunctions from "./template-functions.mjs";
import * as templateTags from "./template-tags.mjs";
import * as widgets from "./widgets.mjs";

const FIXTURES = fileURLToPath(new URL("fixtures/source", import.meta.url));
const ADD_ONS = ["XF", "XFMG"];

/**
 * @param {import("./index.mjs").KindModule} module
 * @param {Set<string> | null} [baseIds]
 */
const build = (module, baseIds = null) =>
  buildKind(module, fsSource(FIXTURES), ADD_ONS, baseIds);

/**
 * @param {ReturnType<typeof build>} file
 * @param {string} id
 */
function item(file, id) {
  const found = file.items.find((candidate) => candidate.id === id);
  assert.ok(found, `${id} is missing`);
  return found;
}

/**
 * @param {object} option
 * @returns {import("./option-form.mjs").Part[]}
 */
const readForm = (option) =>
  /** @type {{ form?: import("./option-form.mjs").Part[] }} */ (option).form ??
  [];

/**
 * @typedef {object} Written
 * @property {string} generated
 * @property {{ id: string, newSince2314: boolean }[]} items
 * @property {{ name: string, multiple: boolean, default: string | null }[]} options
 */

/** @type {(json: string) => Written} */
const parseJson = JSON.parse;

/** @param {string | undefined} json */
const readJson = (json) => parseJson(json ?? "");

/** @param {object} command */
const optionNames = (command) =>
  readJson(JSON.stringify(command)).options.map((option) => option.name);

describe("ADD_ONS", () => {
  it("is exactly the in-scope add-ons", () => {
    assert.deepEqual(IN_SCOPE, [
      "XF",
      "XFMG",
      "XFRM",
      "XFES",
      "XFI",
      "XFAws",
      "XF301VB",
    ]);
  });
});

describe("options", () => {
  it("takes title, description and groups from the data and phrases", () => {
    const file = build(options);
    assert.deepEqual(item(file, "option:XF:boardTitle"), {
      id: "option:XF:boardTitle",
      addOn: "XF",
      nativeId: "boardTitle",
      title: "Board title",
      description:
        "The title of your board. This will be displayed at the top of pages and used in emails.",
      newSince2314: false,
      groups: ["basicBoard", "pwa"],
      displayOrder: { basicBoard: 10, pwa: 10 },
      advanced: false,
      editFormat: "textbox",
      params: {},
      choices: [],
      dataType: "string",
      default: "XenForo",
      defaultRaw: "XenForo",
    });
    assert.equal(file.groupTitles?.basicBoard, "Basic options");
  });

  it("falls back to the id and records a missing phrase", () => {
    const file = build(options);
    const option = item(file, "option:XF:pageLimit");
    assert.equal(option.title, "pageLimit");
    assert.equal(option.description, null);
    assert.ok(file.missingPhrases.includes("option.pageLimit"));
    assert.ok(!file.missingPhrases.includes("option_explain.pageLimit"));
  });

  it("types defaults and keeps the raw value", () => {
    const file = build(options);
    const array = item(file, "option:XF:activitySummaryEmail");
    assert.equal(
      array.defaultRaw,
      '{"enabled":true,"last_activity_min_days":14}',
    );
    assert.deepEqual(array.default, {
      enabled: true,
      last_activity_min_days: 14,
    });
    const serialized = item(file, "option:XF:legacyArray");
    assert.equal(serialized.defaultRaw, 'a:1:{i:0;s:1:"x";}');
    assert.equal(serialized.default, null);
    assert.equal(item(file, "option:XF:boardUrlCanonical").default, false);
    assert.equal(item(file, "option:XF:pageLimit").default, 20);
  });

  it("reads what a reader can enter or choose", () => {
    const file = build(options);
    const limit = item(file, "option:XF:pageLimit");
    assert.deepEqual(limit.params, { min: "1", units: "Days" });
    assert.equal(limit.advanced, true);
    assert.deepEqual(item(file, "option:XF:visitorCount").choices, [
      { value: "all", label: "Show all..." },
      { value: "none", label: "Nothing" },
    ]);
  });

  it("reads the labels on an option's own control", () => {
    const file = build(options);
    const enabled = [{ key: "enabled" }];
    assert.deepEqual(readForm(item(file, "option:XF:activitySummaryEmail")), [
      { key: "enabled", type: "switch", label: "", units: "", within: [] },
      {
        key: "last_activity_min_days",
        type: "value",
        label: "Inactive for",
        units: "Days",
        within: enabled,
      },
      {
        key: "format",
        type: "choice",
        label: "",
        units: "",
        choices: [
          { value: "html", label: "HTML (Beta)" },
          { value: "", label: "Nothing" },
        ],
        within: enabled,
      },
    ]);
    assert.deepEqual(
      readForm(item(file, "option:XF:nameLength")).map(
        ({ label, units }) => `${label} ${units}`,
      ),
      ["Minimum Days", "Maximum Days"],
    );
    assert.equal(
      /** @type {{ editable?: boolean }} */ (
        item(file, "option:XF:setElsewhere")
      ).editable,
      false,
    );
  });

  it("lists the groups shown only in debug mode", () => {
    assert.deepEqual(build(options).debugOnlyGroups, ["debug"]);
  });

  it("never reads an add-on that is out of scope", () => {
    assert.ok(!JSON.stringify(build(options)).includes("secretInternal"));
  });

  it("flags items absent from the base set", () => {
    const file = build(options, new Set(["option:XF:boardTitle"]));
    assert.equal(item(file, "option:XF:boardTitle").newSince2314, false);
    assert.equal(item(file, "option:XF:pageLimit").newSince2314, true);
  });
});

describe("other kinds", () => {
  it("reads permissions", () => {
    const file = build(permissions);
    const permission = item(file, "permission:XF:forum.viewContent");
    assert.equal(permission.title, "View thread content");
    assert.equal(permission.group, "forum");
    assert.equal(permission.interfaceGroup, "forumPermissions");
    assert.equal(permission.type, "flag");
    assert.equal(
      file.groupTitles?.forumPermissions,
      "Forum & thread permissions",
    );
  });

  it("reads code events with their hint and arguments", () => {
    const event = item(build(codeEvents), "code-event:XF:app_setup");
    assert.equal(event.title, "app_setup");
    assert.equal(event.description, "<p>Called when the app is set up.</p>");
    assert.equal(event.hint, "The app class");
    assert.deepEqual(event.arguments, [
      {
        name: "\\XF\\App $app",
        type: "\\XF\\App",
        description: "Global App object.",
      },
    ]);
  });

  it("builds admin navigation paths across add-ons", () => {
    const file = build(acpNavigation);
    const entry = item(file, "acp-navigation:XF:options");
    assert.deepEqual(entry.path, ["Setup", "Options"]);
    assert.equal(entry.parent, "setup");
    assert.equal(entry.link, "options");
    assert.deepEqual(item(file, "acp-navigation:XFMG:xfmgOptions").path, [
      "Setup",
      "Media options",
    ]);
  });

  it("flags development and debug navigation entries", () => {
    const file = build(acpNavigation);
    const hidden = item(file, "acp-navigation:XF:adminNavigation");
    assert.equal(hidden.developmentOnly, true);
    assert.equal(hidden.debugOnly, true);
    const shown = item(file, "acp-navigation:XF:options");
    assert.equal(shown.developmentOnly, false);
    assert.equal(shown.debugOnly, false);
  });

  it("reads legacy code event arguments from the description", () => {
    const event = item(
      build(codeEvents),
      "code-event:XFMG:xfmg_embed_data_handler_prepare",
    );
    assert.deepEqual(event.arguments, [
      {
        name: "&$handlers",
        type: "array",
        description: "an array of classes keyed by BB Code Media Site ID.",
      },
    ]);
  });

  it("reads cron entries, widgets and style property groups", () => {
    assert.equal(
      item(build(cron), "cron:XF:cleanUpDaily").title,
      "Daily clean up",
    );
    assert.deepEqual(item(build(cron), "cron:XF:cleanUpDaily").runRules, {
      day_type: "dom",
      dom: [-1],
      hours: [3],
      minutes: [0],
    });
    assert.equal(
      item(build(widgets), "widget:XF:birthdays").description,
      "A block of avatars of users whose birthday is today.",
    );
    const group = item(build(styleProperties), "style-property:XF:avatar");
    assert.equal(group.title, "Avatars");
    assert.equal(
      group.description,
      "Avatars are graphical representations of users.",
    );
  });

  it("reads core and add-on BB codes", () => {
    const file = build(bbCodes);
    assert.equal(item(file, "bb-code:XF:quote").title, "[QUOTE=name]");
    assert.equal(
      item(file, "bb-code:XF:b").title,
      "[B], [I] - Bold and italics",
    );
    assert.equal(item(file, "bb-code:XF:b").example, "This is [B]bold[/B].");
    assert.equal(item(file, "bb-code:XFMG:gallery").title, "Gallery");
    assert.deepEqual(
      /** @type {{ moreHelp?: object[] }} */ (item(file, "bb-code:XF:url"))
        .moreHelp,
      [
        {
          title: "[URL=link] - Linking (Advanced)",
          description: null,
          example: "[URL=https://www.example.com]Example[/URL]",
        },
      ],
    );
    assert.deepEqual(file.missingPhrases, []);
  });

  it("reads criteria from the template and add-on modifications", () => {
    const file = build(criteria);
    assert.equal(
      item(file, "criteria:XF:user.is_banned").title,
      "User is banned",
    );
    assert.equal(
      item(file, "criteria:XF:page.tab").title,
      "Selected navigation tab ID is:",
    );
    assert.equal(
      item(file, "criteria:XFMG:user.xfmg_media_count").title,
      "User has added at least X media items:",
    );
    assert.equal(file.items.length, 3);
  });

  it("reads routes", () => {
    assert.deepEqual(
      build(routes).items.map((route) => route.id),
      ["route:XF:admin:activity-summary/definitions", "route:XF:public:forums"],
    );
    assert.equal(
      item(build(routes), "route:XF:public:forums").format,
      ":int<node_id,title>/",
    );
  });
});

describe("template syntax", () => {
  it("reads templater, compiler and add-on functions", () => {
    const file = build(templateFunctions);
    assert.deepEqual(
      file.items.map((found) => found.id),
      [
        "template-function:XF:anon_referer",
        "template-function:XF:date",
        "template-function:XF:empty",
        "template-function:XF:phrase",
        "template-function:XFMG:xfmg_thumbnail",
      ],
    );
    const date = item(file, "template-function:XF:date");
    assert.equal(date.method, "XF\\Template\\Templater::fnDate");
    assert.equal(date.description, "Formats a date.");
    assert.deepEqual(date.arguments, ["$date", "$format = null"]);
    assert.equal(item(file, "template-function:XF:phrase").arguments, null);
    assert.equal(
      item(file, "template-function:XF:anon_referer").description,
      "@deprecated use a rel attribute instead",
    );
    assert.equal(item(file, "template-function:XF:empty").description, null);
    assert.equal(
      item(file, "template-function:XF:phrase").method,
      "XF\\Template\\Compiler\\Func\\Phrase::compile",
    );
    assert.equal(
      item(file, "template-function:XFMG:xfmg_thumbnail").method,
      "XFMG\\Template\\TemplaterSetup::fnThumbnail",
    );
  });

  it("leaves out and records a function whose method doesn't exist", () => {
    const file = build(templateFunctions);
    assert.ok(!file.items.some((i) => i.nativeId === "reactions_content"));
    assert.deepEqual(file.unresolved, ["reactions_content"]);
    assert.deepEqual(build(templateFilters).unresolved, []);
  });

  it("reads filters", () => {
    const file = build(templateFilters);
    assert.equal(file.items.length, 1);
    assert.equal(
      item(file, "template-filter:XF:raw").method,
      "XF\\Template\\Templater::filterRaw",
    );
    assert.deepEqual(item(file, "template-filter:XF:raw").arguments, [
      "...$args",
    ]);
  });

  it("reads tags and their classes", () => {
    const file = build(templateTags);
    assert.deepEqual(
      file.items.map((found) => found.nativeId),
      ["checkbox", "checkboxrow", "if"],
    );
    const tag = item(file, "template-tag:XF:checkbox");
    assert.equal(tag.title, "xf:checkbox");
    assert.equal(tag.class, "XF\\Template\\Compiler\\Tag\\CheckBoxRow");
    // Not `label`, which is needed only in one case
    assert.deepEqual(tag.requiredAttributes, ["name", "value"]);
    assert.equal(tag.empty, true);
  });

  it("reads the tags that only work inside others", () => {
    // Not `if`, which is a tag of its own
    assert.deepEqual(build(templateTags).nestedTags, [
      { name: "xf:dependent", parents: ["xf:option"] },
      { name: "xf:option", parents: ["xf:checkbox", "xf:checkboxrow"] },
    ]);
  });
});

describe("entity column types", () => {
  it("reads the type constants and their comments", () => {
    const file = build(entityColumnTypes);
    assert.deepEqual(
      file.items.map((found) => found.nativeId),
      ["BOOL", "INT", "LIST_ARRAY", "SERIALIZED_ARRAY"],
    );
    assert.equal(item(file, "entity-column-type:XF:BOOL").value, 0x10004);
    assert.equal(item(file, "entity-column-type:XF:INT").description, null);
    assert.equal(
      item(file, "entity-column-type:XF:LIST_ARRAY").description,
      "A general purpose list. Not for entities.",
    );
    assert.equal(
      item(file, "entity-column-type:XF:SERIALIZED_ARRAY").description,
      "@deprecated - use JSON_ARRAY instead",
    );
  });
});

describe("cli", () => {
  it("resolves names, descriptions and options through inheritance", () => {
    const file = build(cli);
    assert.deepEqual(
      file.items.map((command) => command.id),
      [
        "cli:XF:xf-addon:install-step",
        "cli:XF:xf-dev:export-phrases",
        "cli:XF:xf-rebuild:threads",
        "cli:XF:xf:addon-install",
        "cli:XF:xf:convert-search",
        "cli:XFMG:xf-rebuild:xfmg-albums",
      ],
    );
    assert.equal(
      item(file, "cli:XF:xf:convert-search").description,
      "Converts the search index",
    );
    const install = item(file, "cli:XF:xf:addon-install");
    assert.equal(install.command, "xf:addon-install");
    assert.equal(install.title, "xf:addon-install");
    assert.equal(install.description, "Installs the add-on's files { safely }");
    assert.deepEqual(install.options, [
      {
        name: "id",
        type: "argument",
        shortcut: null,
        value: "required",
        multiple: false,
        description: "Add-on ID",
        default: null,
      },
      {
        name: "--force",
        type: "option",
        shortcut: "-f",
        value: "none",
        multiple: false,
        description: "Skip checks",
        default: null,
      },
    ]);
    assert.equal(
      item(file, "cli:XF:xf-dev:export-phrases").description,
      "Exports phrases to development files",
    );
    assert.equal(
      item(file, "cli:XF:xf-rebuild:threads").description,
      "Rebuilds thread counters. Thread only.",
    );
    assert.deepEqual(optionNames(item(file, "cli:XF:xf-rebuild:threads")), [
      "--batch",
      "--positions",
      "--ids",
    ]);
    assert.deepEqual(
      readJson(
        JSON.stringify(item(file, "cli:XF:xf-rebuild:threads")),
      ).options.map((option) => option.multiple),
      [false, false, true],
    );
    assert.equal(
      readJson(JSON.stringify(item(file, "cli:XF:xf-rebuild:threads")))
        .options[0].default,
      "500",
    );
    assert.deepEqual(optionNames(item(file, "cli:XF:xf-addon:install-step")), [
      "id",
      "step",
    ]);
  });
});

describe("generateReference", () => {
  const root = mkdtempSync(path.join(tmpdir(), "generate-reference-"));
  const sourceDir = path.join(root, "source");

  /** @param {string[]} args */
  const git = (...args) =>
    execFileSync("git", ["-C", sourceDir, ...args], { encoding: "utf8" });

  /** @param {string} name */
  const run = async (name) => {
    const outDir = path.join(root, name);
    await generateReference({
      sourceDir,
      outDir,
      addOns: ADD_ONS,
      baseTag: "2314",
    });
    return new Map(
      readdirSync(outDir).map((file) => [
        file,
        readFileSync(path.join(outDir, file), "utf8"),
      ]),
    );
  };

  before(() => {
    cpSync(FIXTURES, sourceDir, { recursive: true });
    const optionsFile = path.join(sourceDir, "src/addons/XF/_data/options.xml");
    const current = readFileSync(optionsFile, "utf8");
    writeFileSync(
      optionsFile,
      current.replace(/<option option_id="pageLimit".*?<\/option>/s, ""),
    );
    git("init", "--quiet");
    git("config", "user.name", "Test");
    git("config", "user.email", "test@example.com");
    git("config", "commit.gpgsign", "false");
    git("config", "tag.gpgsign", "false");
    git("add", ".");
    git("commit", "--quiet", "-m", "base");
    git("tag", "2314");
    writeFileSync(optionsFile, current);
    git("commit", "--quiet", "-am", "head");
  });

  after(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it("writes one file per kind and source.json", async () => {
    const files = await run("first");
    assert.deepEqual([...files.keys()].sort(), [
      "acp-navigation.json",
      "bb-codes.json",
      "cli.json",
      "code-events.json",
      "criteria.json",
      "cron.json",
      "entity-column-types.json",
      "options.json",
      "permissions.json",
      "routes.json",
      "source.json",
      "style-properties.json",
      "template-filters.json",
      "template-functions.json",
      "template-tags.json",
      "widgets.json",
    ]);
    const source = readJson(files.get("source.json"));
    assert.deepEqual(
      { ...source, generated: "" },
      {
        commit: git("rev-parse", "HEAD").trim(),
        version: "2.3.15",
        baseTag: "2314",
        generated: "",
      },
    );
    assert.ok(!files.get("source.json")?.includes(root));
    const written = readJson(files.get("options.json"));
    assert.deepEqual(
      written.items.filter((i) => i.newSince2314).map((i) => i.id),
      ["option:XF:pageLimit"],
    );
  });

  it("is deterministic", async () => {
    const [first, second] = [await run("a"), await run("b")];
    for (const files of [first, second]) {
      files.set(
        "source.json",
        (files.get("source.json") ?? "").replace(/"generated": ".*"/, ""),
      );
    }
    assert.deepEqual(first, second);
  });

  it("fails on an unknown base tag", async () => {
    await assert.rejects(
      generateReference({
        sourceDir,
        outDir: path.join(root, "bad"),
        addOns: ADD_ONS,
        baseTag: "9999",
      }),
      /9999/,
    );
  });
});
