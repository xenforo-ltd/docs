import { loadForms, readForm } from "./option-form.mjs";
import { readRows, text } from "./xml.mjs";

export const kind = "option";
export const file = "options";

/**
 * @param {string} raw
 * @param {string} dataType
 * @returns {string | number | boolean | object | null}
 */
function typedDefault(raw, dataType) {
  if (dataType === "boolean") {
    return raw === "1" || raw === "true";
  }
  if (dataType.endsWith("integer") || dataType === "numeric") {
    return raw.trim() !== "" && Number.isFinite(Number(raw))
      ? Number(raw)
      : null;
  }
  if (dataType === "array") {
    try {
      const parsed = /** @type {unknown} */ (JSON.parse(raw));
      return typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }
  return raw;
}

const PHRASE = /\{\{\s*phrase\('([^']+)'\)\s*\}\}/g;

/** Edit formats whose parameters are the choices on offer. */
const CHOICE_FORMATS = new Set(["radio", "select", "checkbox"]);

/** Edit formats that draw the option with code or a template of its own. */
const OWN_CONTROL = new Set(["callback", "template"]);

/** Edit formats whose parameters set up a number or text box. */
const BOX_FORMATS = new Set(["spinbox", "textbox", "onofftextbox"]);

/**
 * The `name=value` lines of an option's edit format parameters, with the
 * phrases in them looked up.
 *
 * @param {string} params
 * @param {import("./phrases.mjs").Lookup} lookup
 * @returns {[string, string][]}
 */
function formatParams(params, lookup) {
  return params
    .split(/\r?\n/)
    .filter((line) => line.includes("="))
    .map((line) => {
      const at = line.indexOf("=");
      return [
        line.slice(0, at).trim(),
        line
          .slice(at + 1)
          .trim()
          .replace(PHRASE, (_match, /** @type {string} */ name) =>
            lookup.title(name, name),
          ),
      ];
    });
}

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
  const templates = loadForms(source, addOns);
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "options", "option").map((row) => {
      const nativeId = text(row.option_id);
      const dataType = text(row.data_type);
      const raw =
        row.default_value === undefined ? null : text(row.default_value);
      const relations =
        /** @type {import("./xml.mjs").XmlElement[] | undefined} */ (
          row.relation
        ) ?? [];

      const editFormat = text(row.edit_format);
      const params = formatParams(text(row.edit_format_params), lookup);
      /** @type {{ [name: string]: string | undefined }} */
      const settings = Object.fromEntries(params);
      const template =
        settings.template ??
        (editFormat === "template"
          ? text(row.edit_format_params).trim()
          : `option_template_${nativeId}`);
      const form = OWN_CONTROL.has(editFormat)
        ? readForm(nativeId, template, settings.units ?? "", templates, lookup)
        : [];

      return {
        addOn,
        nativeId,
        title: lookup.title(`option.${nativeId}`, nativeId),
        description: lookup.optional(`option_explain.${nativeId}`),
        groups: relations.map((relation) => text(relation.group_id)).sort(),
        displayOrder: Object.fromEntries(
          relations.map((relation) => [
            text(relation.group_id),
            Number(text(relation.display_order)),
          ]),
        ),
        // Hidden until the administrator shows advanced options
        advanced: text(row.advanced) === "1",
        editFormat,
        params: BOX_FORMATS.has(editFormat) ? Object.fromEntries(params) : {},
        choices: CHOICE_FORMATS.has(editFormat)
          ? params.map(([value, label]) => ({ value, label }))
          : [],
        ...(form.length && { form }),
        ...(template === "option_template_uneditable" && { editable: false }),
        dataType,
        default: raw === null ? null : typedDefault(raw, dataType),
        defaultRaw: raw,
      };
    }),
  );
}

/** @type {import("./index.mjs").GroupTitles} */
export function groupTitles(source, addOns, lookup) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "option_groups", "group").map((row) => {
      const id = text(row.group_id);
      return /** @type {[string, string]} */ ([
        id,
        lookup.title(`option_group.${id}`, id),
      ]);
    }),
  );
}

/** @type {import("./index.mjs").DebugOnlyGroups} */
export function debugOnlyGroups(source, addOns) {
  return addOns.flatMap((addOn) =>
    readRows(source, addOn, "option_groups", "group")
      .filter((row) => text(row.debug_only) === "1")
      .map((row) => text(row.group_id)),
  );
}
