// The settings inside an option that has a control of its own, and the labels
// an administrator sees on them, read from the option's admin template.
import { XMLParser } from "fast-xml-parser";

import { plainText } from "./phrases.mjs";
import { readRows, text } from "./xml.mjs";

/**
 * One setting in an option's control.
 *
 * @typedef {object} Part
 * @property {string} key The name its value is saved under, or an empty
 *   string when it's the option's whole value.
 * @property {"choice" | "switch" | "value"} type
 * @property {string} label Empty when the control shows only the option's
 *   title next to it.
 * @property {string} units Such as `Days`, or an empty string.
 * @property {{ value: string, label: string }[]} [choices]
 * @property {{ key: string, value?: string }[]} within The switches that must
 *   be on, and the choices that must be made, for it to do anything.
 */

/** @typedef {{ [tag: string]: unknown }} Node */

const PHRASE = /\{\{\s*phrase\('([^']+)'[^{}]*(?:\{[^{}]*\}[^{}]*)*\)\s*\}\}/gu;

/** Parts of a control that aren't settings. */
const SKIPPED = new Set([
  "xf:css",
  "xf:explain",
  "xf:hiddenval",
  "xf:hint",
  "xf:html",
  "xf:js",
  "xf:label",
  "dfn",
  "p",
]);

const CHOICES = new Set(["xf:radio", "xf:radiorow", "xf:select"]);
const VALUES = new Set([
  "xf:numberbox",
  "xf:textarea",
  "xf:textbox",
  "xf:tokeninput",
]);

/** @param {string} label */
const withoutEnding = (label) =>
  label
    .replaceAll(/\{\{[^}]*\}\}|\{[^}]*\}/gu, "")
    .replaceAll(/\s+/gu, " ")
    .trim()
    .replace(/(?:: @\.\.\.|[:.])$/u, "");

/** @param {Node} node */
const tagOf = (node) =>
  Object.keys(node).find((name) => name !== ":@") ?? "#text";

/** @param {Node} node */
const childrenOf = (node) => {
  const children = node[tagOf(node)];
  return Array.isArray(children) ? /** @type {Node[]} */ (children) : [];
};

/**
 * @param {Node} node
 * @param {string} name
 * @returns {string | undefined}
 */
const attribute = (node, name) =>
  /** @type {{ [name: string]: string | undefined } | undefined} */ (
    node[":@"]
  )?.[name];

/**
 * @param {Node[]} nodes
 * @param {Set<string>} [skipped] Tags whose text is left out.
 * @returns {string}
 */
const textOf = (nodes, skipped = new Set()) =>
  nodes
    .map((node) =>
      typeof node["#text"] === "string"
        ? node["#text"]
        : skipped.has(tagOf(node))
          ? ""
          : textOf(childrenOf(node), skipped),
    )
    .join("");

/**
 * @param {Node} node
 * @returns {string | undefined} The key in `{$inputName}[key]`, an empty
 *   string for the option itself, or `undefined` for anything else.
 */
function keyOf(node) {
  const match = /^\{\$inputName\}(?:\[(\w+)\])?$/u.exec(
    attribute(node, "name") ?? "",
  );
  return match ? (match.at(1) ?? "") : undefined;
}

/**
 * @param {string} template An option's admin template.
 * @param {import("./phrases.mjs").Lookup} lookup
 * @returns {Part[]} In the order the control shows them.
 */
export function parseForm(template, lookup) {
  /**
   * @param {string} value
   * @returns {string} A label as it's shown.
   */
  const words = (value) =>
    withoutEnding(
      plainText(
        value.replaceAll(PHRASE, (_match, /** @type {string} */ name) =>
          lookup.title(name, name),
        ),
      ),
    );
  /** @type {{ parse: (xml: string) => Node[] }} */
  const parser = new XMLParser({
    preserveOrder: true,
    ignoreAttributes: false,
    allowBooleanAttributes: true,
    attributeNamePrefix: "",
    trimValues: false,
    parseTagValue: false,
  });
  /** @type {Part[]} */
  const parts = [];

  /** @param {Node} option */
  const optionLabel = (option) => {
    const children = childrenOf(option);
    const label = children.find((child) => tagOf(child) === "xf:label");
    return words(
      attribute(option, "label") ??
        (label
          ? textOf(childrenOf(label))
          : textOf(
              children.filter(
                (child) => !SKIPPED.has(tagOf(child)) || child["#text"],
              ),
              new Set(["xf:dependent", "xf:hint"]),
            )),
    );
  };

  /**
   * @param {Node[]} nodes
   * @param {Part["within"]} within
   * @param {string} outer The label of the option they're in.
   */
  const walk = (nodes, within, outer) => {
    let label = "";
    for (const node of nodes) {
      const tag = tagOf(node);
      const children = childrenOf(node);
      const key = keyOf(node);

      if (tag === "#text" || SKIPPED.has(tag)) {
        continue;
      }
      if (CHOICES.has(tag) && key !== undefined) {
        const options = children.filter(
          (child) => tagOf(child) === "xf:option",
        );
        /** @param {Node} option */
        const valueOf = (option) => attribute(option, "value") ?? "";
        parts.push({
          key,
          type: "choice",
          label: words(attribute(node, "label") ?? (label || outer)),
          units: "",
          choices: options.map((option) => ({
            value: valueOf(option),
            label: optionLabel(option),
          })),
          within,
        });
        for (const option of options) {
          walk(
            childrenOf(option),
            [...within, { key, value: valueOf(option) }],
            optionLabel(option),
          );
        }
      } else if (tag === "xf:option") {
        const own = optionLabel(node);
        if (key !== undefined) {
          parts.push({ key, type: "switch", label: own, units: "", within });
        }
        walk(children, key === undefined ? within : [...within, { key }], own);
      } else if (VALUES.has(tag)) {
        if (key !== undefined) {
          parts.push({
            key,
            type: "value",
            label: words(
              label || outer || (attribute(node, "placeholder") ?? ""),
            ),
            units: words(attribute(node, "units") ?? ""),
            within,
          });
        }
      } else {
        const before = parts.length;
        walk(children, within, label || outer);
        if (parts.length === before) {
          // Words with no input in them are the label of the next one
          const heard = words(textOf(children));
          label = heard.length > 1 ? heard : label;
        } else if (attribute(node, "class")?.startsWith("inputGroup")) {
          // The units come after the inputs, in the same group
          const [units] = children
            .map((child) => words(textOf([child])))
            .filter((value) => value.length > 1)
            .slice(-1);
          for (const part of parts.slice(before)) {
            part.units ||= units;
          }
        }
      }
    }
  };

  walk(parser.parse(template), [], "");
  return parts;
}

/** An email handler shows its settings only once it's set up. */
const EMAIL_HANDLER = /** @type {const} */ ([
  { key: "enabled", type: "switch", phrase: "" },
  { key: "type", type: "value", phrase: "connection_type" },
]);

/** @type {Record<string, readonly { key: string, type: Part["type"], phrase: string }[]>} */
const HAND_WRITTEN = {
  emailBounceHandler: EMAIL_HANDLER,
  emailUnsubscribeHandler: EMAIL_HANDLER,
  emailDkim: [{ key: "enabled", type: "switch", phrase: "" }],
};

const METRICS = [
  "view_count",
  "reply_count",
  "reaction_count",
  "reaction_score",
  "vote_count",
  "vote_score",
];

/**
 * @param {import("./source.mjs").Source} source
 * @param {string[]} addOns
 * @returns {Map<string, string>} The admin templates of options, by title.
 */
export const loadForms = (source, addOns) =>
  new Map(
    addOns.flatMap((addOn) =>
      readRows(source, addOn, "templates", "template")
        .filter(
          (row) =>
            text(row.type) === "admin" &&
            text(row.title).startsWith("option_template_"),
        )
        .map((row) => /** @type {const} */ ([text(row.title), text(row)])),
    ),
  );

/**
 * @param {string} id The option's ID.
 * @param {string} name The template its control is in.
 * @param {string} units
 * @param {Map<string, string>} templates
 * @param {import("./phrases.mjs").Lookup} lookup
 * @returns {Part[]}
 */
export function readForm(id, name, units, templates, lookup) {
  if (Object.hasOwn(HAND_WRITTEN, id)) {
    return HAND_WRITTEN[id].map(({ key, type, phrase }) => ({
      key,
      type,
      label: phrase && lookup.title(phrase, phrase),
      units: "",
      within: key === "enabled" ? [] : [{ key: "enabled" }],
    }));
  }
  if (id === "emailTransport") {
    return [
      {
        key: "emailTransport",
        type: "choice",
        label: "",
        units: "",
        choices: [
          {
            value: "sendmail",
            label: lookup.title("php_built_in_mail_system", "sendmail"),
          },
          { value: "smtp", label: "SMTP" },
        ],
        within: [],
      },
    ];
  }
  if (id === "trendingContentWeights") {
    return METRICS.map((metric) => ({
      key: metric,
      type: "value",
      label: lookup.title(`activity_log_metric.${metric}`, metric),
      units: lookup.title("points", "points"),
      within: [],
    }));
  }
  return parseForm(templates.get(name) ?? "", lookup).map((part) => ({
    ...part,
    units: part.units || units,
  }));
}
