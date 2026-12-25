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

/** @type {import("./index.mjs").Extract} */
export function extract(source, addOns, lookup) {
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

      return {
        addOn,
        nativeId,
        title: lookup.title(`option.${nativeId}`, nativeId),
        description: lookup.optional(`option_explain.${nativeId}`),
        groups: relations.map((relation) => text(relation.group_id)).sort(),
        editFormat: text(row.edit_format),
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
