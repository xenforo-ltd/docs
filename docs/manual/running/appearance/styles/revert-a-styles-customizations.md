---
title: Revert customizations in a style
description: Revert chosen or all customized templates and style properties in a style back to the parent's versions.
type: how-to
covers:
  - acp-task:XF:revert-a-styles-customizations
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

Reverting removes changes made in a [style](../../../concepts/styles-and-languages/styles.md), so that it uses its [parent's version](../../../concepts/styles-and-languages/style-inheritance.md) again, or XenForo's original if it has no parent. You can revert several [templates](../../../concepts/styles-and-languages/templates.md) and [style properties](../../../concepts/styles-and-languages/style-properties.md) at once, for example to clear out old changes or start the style again. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

For a single change, see [Revert a template](./templates/revert-a-template.md) or [Revert a style property](./revert-a-style-property.md).

## Before you start

- [Export the style as an archive](./export-a-style.md), so that you can bring the changes back. A [backup of your board](../../../installing/back-up-and-move/back-up.md) also contains them.
- [See what the style has customized](./see-what-a-style-has-customized.md) and decide what to revert. If you [installed the style](./import-a-style.md), its whole design is in that list, so reverting everything removes the design.
- To keep CSS you added, leave the `extra.less` template out.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**.

2. Select the three dots in the style's row, then **Customized components**.

3. Select the checkbox next to each template and style property to revert. The checkbox in a section's heading selects the whole section, and **Select all** at the bottom selects everything.

   Both of these also select items that the filter box has hidden. Clear the filter and check the list before you go on.

4. Select **Revert**. XenForo shows how many templates and style properties it will revert, and asks you to confirm.

   :::danger
   Reverting permanently deletes this style's version of everything you selected. A template or style property that exists only in this style is deleted completely. Child styles that inherited these changes lose them too.
   :::

5. Check the numbers, then select **Revert**.

## Check that it worked

Open **Customized components** for the style again. What you reverted is no longer listed. Then look at your board in that style.

## Undo the change

[Import the archive](./import-a-style.md) you exported, and choose **Overwrite style** with the same style. This puts all of the style's templates and style properties back as they were when you exported it, so any changes you've made since then are lost.

## Related

- [Compare a template with its parent](./templates/compare-a-template-with-its-parent.md): check a change before you revert it
- [Merge outdated templates](./templates/merge-outdated-templates.md): keep a customization but bring it up to date
- [Delete a style](./delete-a-style.md)
