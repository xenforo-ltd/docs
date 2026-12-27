---
title: Revert a template
description: Delete a template's customization in a style so it goes back to the parent style's version.
type: how-to
covers:
  - acp-task:XF:revert-a-template
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Reverting a [template](../../../../concepts/styles-and-languages/templates.md) deletes your customized copy of it from a [style](../../../../concepts/styles-and-languages/styles.md). The style then uses the version from its [parent style](../../../../concepts/styles-and-languages/style-inheritance.md), or XenForo's original if no parent customizes it. Do this when a customization has broken a page, or when you no longer need it. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

To go back to one of your own earlier versions instead, see [View or restore a template's history](./view-template-history.md). To revert several templates at once, see [Revert customizations in a style](../revert-a-styles-customizations.md).

## Before you start

- Save a copy of your version if you might want any of it again: open the template and copy its code into a text file. To keep a copy of everything you've customized in the style, [export the style](../export-a-style.md).
- Check whether the style has child styles. They lose the customization too, unless they have their own copy of the template.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Templates**.

2. If the style shown isn't the one you want, select **Style:** above the list and choose it. For an email template, also select the **Email** tab.

3. Find the template. A template customized in this style has a red line at the left of its row, and a delete icon at the end. An orange line means the customization is in a parent style, so you have to revert it there.

4. Select the delete icon, which is labeled **Revert** when you point at it. A confirmation opens with the names of the style and the template.

   If you have the template open in the editor, select **Revert** at the top of the page instead.

   :::danger
   Reverting permanently deletes your current version of the template. It isn't added to the template's history. If you created the template yourself and no parent style has it, the whole template is deleted.
   :::

5. Select **Revert**.

## Check that it worked

In the template list, the template no longer has a red line or a delete icon. Open a page on the board that uses it, in the same style: your change is gone.

## Undo the change

Open the template in the style, paste in the code you saved, and select **Save**. If reverting deleted the whole template, [add it again](./add-a-template.md) with the saved code.

If you didn't save a copy, your last version is lost, but you may be able to recover an earlier one. Make any small change to the template and save it, so that the style has its own copy again. Reload the page, then select **View history**. Versions you had replaced before the revert are listed, if they're still within the time XenForo keeps them.

## Related

- [View or restore a template's history](./view-template-history.md)
- [Compare a template with its parent](./compare-a-template-with-its-parent.md): see your changes before you revert them
- [Revert customizations in a style](../revert-a-styles-customizations.md)
- [Merge outdated templates](./merge-outdated-templates.md): keep your changes and add XenForo's
