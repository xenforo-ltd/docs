---
title: View or restore a template's history
description: See earlier versions of a template, compare them with the current one and restore one.
type: how-to
covers:
  - acp-task:XF:view-template-history
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

XenForo keeps the earlier versions of each [template](../../../../concepts/styles-and-languages/templates.md) you edit in a [style](../../../../concepts/styles-and-languages/styles.md). Look through them to see what you changed, or to go back to a version that worked after an edit breaks something. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

By default, a version is kept for 30 days after you replace it. The **Template history length** option, in **Setup > Options > Admin control panel**, sets the number of days, and `0` keeps every version. It's an [advanced option](../../../system/admin-control-panel/show-advanced-options.md), so you may have to show those first. Raising it doesn't bring back versions that are already gone.

## Steps

Find the version first, then restore it if you want it back.

### Find the version you want

1. In the admin control panel, go to **Appearance > Styles & templates > Templates**.

2. If the style shown isn't the one you want, select **Style:** above the list and choose it. For an email template, also select the **Email** tab.

3. Select the template. To find it quickly, type part of its name in the **Filter** box.

4. Below the editor, select **View history**. A list of versions opens under the editor, newest first. **Current version** is the one in use, and the date on each other row is when that version was saved.

   If there's no **View history** button, XenForo holds no earlier versions of this template.

5. To read a version, select **View pre-edit version** in its row. Its code opens in an overlay, a window over the page.

6. To see what changed between two versions, choose one in the **Old** column and one in the **New** column, then select **Compare**. Lines marked red are only in the old version, and lines marked green are only in the new one. The list starts with your last edit chosen, so you can select **Compare** straight away to see it.

If the style has no customized copy of the template, the history belongs to the version it inherits. If you customized it recently, the oldest version in the list is the one you started from, before your first change.

### Restore a version

There's no restore button. You copy the old version into the editor and save it.

:::warning
Restoring a version from before an upgrade also takes out anything you merged from that upgrade. Saving marks the template as up to date, so it won't appear on the list under **Appearance > Styles & templates > Outdated templates**. [Compare it with the parent](./compare-a-template-with-its-parent.md) afterward to see what's missing.
:::

1. Select **View pre-edit version** in the row of the version you want, then select and copy all of its code.
2. Close the overlay.
3. In the editor, delete all of the current code and paste the old code in its place.
4. Select **Save**.

## Check that it worked

Open a page on the board that uses the template, in the same style. It should look as it did with the old version.

## Undo the change

The version you replaced is now in the history too. Reload the template's page, select **View history**, and restore the newest version in the list.

## Related

- [Revert a template](./revert-a-template.md): remove your customization completely
- [Compare a template with its parent](./compare-a-template-with-its-parent.md)
- [Edit a template](./edit-a-template.md)
- [Merge outdated templates](./merge-outdated-templates.md)
