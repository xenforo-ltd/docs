// Generates the reference data in `data/2.3/` from a checkout of XenForo:
// node scripts/generate-reference/index.mjs --source <checkout>
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import * as acpNavigation from "./acp-navigation.mjs";
import * as bbCodes from "./bb-codes.mjs";
import * as cli from "./cli.mjs";
import * as codeEvents from "./code-events.mjs";
import * as criteria from "./criteria.mjs";
import * as cron from "./cron.mjs";
import * as entityColumnTypes from "./entity-column-types.mjs";
import * as options from "./options.mjs";
import * as permissions from "./permissions.mjs";
import { createLookup, loadPhrases } from "./phrases.mjs";
import * as routes from "./routes.mjs";
import { fsSource, git, gitSource } from "./source.mjs";
import * as styleProperties from "./style-properties.mjs";
import * as templateFilters from "./template-filters.mjs";
import * as templateFunctions from "./template-functions.mjs";
import * as templateTags from "./template-tags.mjs";
import * as widgets from "./widgets.mjs";

export const ADD_ONS = [
  "XF",
  "XFMG",
  "XFRM",
  "XFES",
  "XFI",
  "XFAws",
  "XF301VB",
];

/**
 * @typedef {object} RawItem
 * @property {string} addOn
 * @property {string} nativeId
 * @property {string} title
 * @property {string | null} description
 */

/**
 * @typedef {(
 *   source: import("./source.mjs").Source,
 *   addOns: string[],
 *   lookup: import("./phrases.mjs").Lookup,
 * ) => (RawItem & { [key: string]: unknown })[]} Extract
 */

/**
 * @typedef {(
 *   source: import("./source.mjs").Source,
 *   addOns: string[],
 *   lookup: import("./phrases.mjs").Lookup,
 * ) => [string, string][]} GroupTitles Pairs of group id and title.
 */

/**
 * @typedef {(
 *   source: import("./source.mjs").Source,
 *   addOns: string[],
 * ) => string[]} Unresolved Names registered for something that doesn't exist.
 */

/**
 * @typedef {(
 *   source: import("./source.mjs").Source,
 *   addOns: string[],
 * ) => string[]} DebugOnlyGroups Ids of the groups shown only in debug mode.
 */

/**
 * @typedef {(
 *   source: import("./source.mjs").Source,
 *   addOns: string[],
 * ) => { name: string, parents: string[] }[]} NestedTags Tags that only work
 *   inside others.
 */

/**
 * @typedef {object} KindModule
 * @property {string} kind The prefix of its item ids.
 * @property {string} file
 * @property {Extract} extract
 * @property {GroupTitles} [groupTitles]
 * @property {Unresolved} [unresolved]
 * @property {DebugOnlyGroups} [debugOnlyGroups]
 * @property {NestedTags} [nestedTags]
 */

/** @type {KindModule[]} */
const KINDS = [
  acpNavigation,
  bbCodes,
  cli,
  codeEvents,
  criteria,
  cron,
  entityColumnTypes,
  options,
  permissions,
  routes,
  styleProperties,
  templateFilters,
  templateFunctions,
  templateTags,
  widgets,
];

/**
 * @param {string} a
 * @param {string} b
 */
const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

/**
 * @param {KindModule} module
 * @param {RawItem} item
 */
const itemId = (module, item) =>
  `${module.kind}:${item.addOn}:${item.nativeId}`;

/**
 * @param {KindModule} module
 * @param {import("./source.mjs").Source} source
 * @param {string[]} addOns
 * @param {Set<string> | null} baseIds Ids that existed at the base tag.
 * @param {Map<string, string>} [phrases]
 */
export function buildKind(
  module,
  source,
  addOns,
  baseIds,
  phrases = loadPhrases(source, addOns),
) {
  const lookup = createLookup(phrases);
  const items = module
    .extract(source, addOns, lookup)
    .map(({ addOn, nativeId, title, description, ...rest }) => {
      const id = itemId(module, { addOn, nativeId, title, description });
      return {
        id,
        addOn,
        nativeId,
        title,
        description,
        newSince2314: baseIds ? !baseIds.has(id) : false,
        ...rest,
      };
    })
    .sort((a, b) => compare(a.id, b.id));

  const duplicate = items.find((item, i) => item.id === items[i - 1]?.id);
  if (duplicate) {
    throw new Error(`Duplicate item ${duplicate.id}`);
  }

  const groups = module.groupTitles?.(source, addOns, lookup);

  return {
    kind: module.kind,
    items,
    missingPhrases: [...lookup.missing].sort(compare),
    ...(module.unresolved && {
      unresolved: module.unresolved(source, addOns),
    }),
    ...(groups && {
      groupTitles: Object.fromEntries(groups.sort(([a], [b]) => compare(a, b))),
    }),
    ...(module.debugOnlyGroups && {
      debugOnlyGroups: module.debugOnlyGroups(source, addOns).sort(compare),
    }),
    ...(module.nestedTags && {
      nestedTags: module
        .nestedTags(source, addOns)
        .sort((a, b) => compare(a.name, b.name)),
    }),
  };
}

/**
 * @param {object} options
 * @param {string} options.sourceDir A checkout of the XenForo source.
 * @param {string} options.outDir
 * @param {string[]} options.addOns
 * @param {string} options.baseTag Items absent at this tag are flagged new.
 * @returns {Promise<void>}
 */
export function generateReference({ sourceDir, outDir, addOns, baseTag }) {
  return new Promise((resolve) => {
    const source = fsSource(sourceDir);
    const base = gitSource(sourceDir, baseTag);
    const commit = git(sourceDir, ["rev-parse", "HEAD"]).trim();
    const version = /\$version\s*=\s*'([^']+)'/.exec(
      source.read("src/XF.php") ?? "",
    )?.[1];
    if (!version) {
      throw new Error("No version in src/XF.php");
    }

    const phrases = loadPhrases(source, addOns);
    const files = KINDS.map((module) => {
      const baseIds = new Set(
        module
          .extract(base, addOns, createLookup(new Map()))
          .map((item) => itemId(module, item)),
      );
      return /** @type {const} */ ([
        module.file,
        buildKind(module, source, addOns, baseIds, phrases),
      ]);
    });

    mkdirSync(outDir, { recursive: true });
    for (const [name, contents] of [
      ...files,
      /** @type {const} */ ([
        "source",
        {
          commit,
          version,
          baseTag,
          generated: new Date().toISOString().slice(0, 10),
        },
      ]),
    ]) {
      writeFileSync(
        path.join(outDir, `${name}.json`),
        `${JSON.stringify(contents, null, 2)}\n`,
      );
    }
    resolve();
  });
}

if (import.meta.main) {
  const { values } = parseArgs({
    options: {
      source: { type: "string" },
      out: {
        type: "string",
        default: fileURLToPath(new URL("../../data/2.3", import.meta.url)),
      },
      "base-tag": { type: "string", default: "2314" },
    },
  });

  if (!values.source) {
    console.error("Usage: pnpm generate:reference --source <checkout>");
    process.exit(1);
  }

  await generateReference({
    sourceDir: values.source,
    outDir: values.out,
    addOns: ADD_ONS,
    baseTag: values["base-tag"],
  });
}
