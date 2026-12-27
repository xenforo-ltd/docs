---
title: Check a template modification
description: See the template modification log to find modifications that didn't match or caused errors.
type: how-to
covers:
  - acp-task:XF:view-template-modification-log
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

[Add-ons](../../../../concepts/board/add-ons.md) use [template modifications](../../../../concepts/styles-and-languages/template-modifications.md) to change your board's pages: each one finds some text in a [template](../../../../concepts/styles-and-languages/templates.md) and changes it. If the text isn't there, the change is missing and the page shows no error. When an add-on's button, link or block doesn't appear, check whether its modifications were applied. This doesn't need development mode. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../../concepts/groups-and-permissions/administrators.md).

## Steps

Read each modification's result first, then fix what the log shows.

### Find the results

1. In the admin control panel, go to **Appearance > Styles & templates > Template modifications**.
2. Select the **Public** tab for the board's pages, **Email** for emails, or **Admin** for the admin control panel. The **Admin** tab is only there in [development mode](../../../../../devs/concepts/add-ons/development-mode.md).
3. Find the modification. They're grouped by add-on, and each row shows the template it changes and usually a description. If a disabled add-on made it, it isn't listed.
4. Check that its toggle is on. If it's off, the modification isn't applied, and its numbers are all 0.
5. Look at the three numbers in the row, such as `2 / 0 / 0`:
   - **First, green:** how many times the change was made, added up over the original template and the customized copies in your [styles](../../../../concepts/styles-and-languages/styles.md).
   - **Second, gray:** how many versions of the template don't contain the text.
   - **Third, red:** how many versions had an error.
6. Select the numbers to open the **Template modification log**. It has a row for **Master style**, which is the original template, and one for each style with a customized copy. A style without a row uses its parent style's result.

### Fix what the log shows

| Status | Apply count | What it means | What to do |
| --- | --- | --- | --- |
| **OK** | 1 or more | The change was made. | If you still can't see it, it may show only to some members or on some pages. Check the add-on's options and [permissions](../../../../concepts/groups-and-permissions/permissions.md). |
| **OK** | 0, for one of your styles | Your customized template doesn't have the text. | Put the text back, as described below. |
| **OK** | 0, for **Master style** | The original template doesn't have the text. | Look for a version of the add-on made for your XenForo version, or ask its developer. |
| **Compiler error (may be from another template modification)** | - | A modification of this template produced code that XenForo can't use, so none of them are applied. | Find the faulty one, as described below. |
| Any other message | - | The modification itself has a mistake. | Send the message to the add-on's developer. |

If the log says "This template modification does not match any templates.", the modification is turned off, or your board doesn't have that template. It may belong to an add-on you don't have.

#### Put back the missing text

1. In the list, select the modification to open it. **Find** shows the text it looks for. If **Search type** is **Regular expression** or **PHP callback**, it's a pattern, not the exact text.
2. [Compare your template with its parent](./compare-a-template-with-its-parent.md) to see the lines you removed or changed.
3. [Edit the template](./edit-a-template.md) in your style, put the text back and save. If you don't need your customization, [revert the template](./revert-a-template.md) instead.

#### Find a faulty modification

1. In the list, type the template's name in the **Filter** box to show every modification that changes it.
2. Turn one of them off. If XenForo shows an error, the fault is in another one, so try the next.
3. When one turns off without an error, it's the faulty one. Leave it off and tell the add-on's developer.

If none of them can be turned off without an error, more than one is faulty. [Disable the add-ons](../../../system/add-ons/enable-or-disable-an-add-on.md) that made them, one at a time.

## Check that it worked

Reload the list. For each modification that's turned on, the first number is 1 or more, and the other two are 0. Then open a page that uses the template, and check that the add-on's change is there.

## Undo the change

Use the toggle to turn a modification on again. If you edited a template, [restore its earlier version](./view-template-history.md).

## Related

- [Create a template modification](./create-a-template-modification.md)
- [Merge outdated templates](./merge-outdated-templates.md): an old customized template can lack the text an add-on looks for
- [Upgrade an add-on](../../../system/add-ons/upgrade-an-add-on.md)
