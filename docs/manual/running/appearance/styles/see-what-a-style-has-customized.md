---
title: See what a style has customized
description: List the templates and style properties that have been changed or added in a style.
type: how-to
covers:
  - acp-task:XF:view-a-styles-customizations
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

XenForo can list every [template](../../../concepts/styles-and-languages/templates.md) and [style property](../../../concepts/styles-and-languages/style-properties.md) that differs in a [style](../../../concepts/styles-and-languages/styles.md) from what it would inherit. Look at the list to see what someone changed, or to find the change that broke a page. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**.
2. Select the three dots in the style's row, then **Customized components**.
3. Look through the two sections. Leave the checkboxes alone: they're for [reverting customizations](./revert-a-styles-customizations.md).
   - **Templates** lists the templates changed or added in this style. Each one that comes from XenForo or an add-on shows the version of XenForo, or of that [add-on](../../../concepts/board/add-ons.md), when the template was last saved, for example "Customized in 2.3.10.". CSS that you [added to the style](./add-custom-css.md) is in the `extra.less` template.
   - **Style properties** lists the changed settings, such as a color or a font size.
4. To see a change, select it:
   - A template opens in the editor. Select **View custom changes** to [compare it with the parent's version](./templates/compare-a-template-with-its-parent.md).
   - A style property opens the group of settings it belongs to. Changed settings there are marked **Revert customized value**.

To look at another style, use the **Style:** menu above the list.

If you see "This style contains no customized templates or style properties.", the style has no templates or style properties of its own.

## What the list leaves out

- **Changes made in a parent style.** The style [inherits](../../../concepts/styles-and-languages/style-inheritance.md) them, but they're listed under the parent. Check each parent too when you're looking for the cause of a problem.
- **Asset locations**, the folders where the style's images are. Select the style's title in the list of styles to see them.
- **Changed wording.** Buttons, labels and messages are [phrases](../../../concepts/styles-and-languages/phrases.md), which belong to a language, not a style.

A style you [installed](./import-a-style.md) usually has a long list, because its whole design is made of customizations. Changes you made in the same style aren't marked separately.

## Related

- [Revert customizations in a style](./revert-a-styles-customizations.md)
- [Merge outdated templates](./templates/merge-outdated-templates.md): bring customized templates up to date after an upgrade
- [Find which template renders a page](./templates/find-which-template-to-edit.md)
