---
title: Delete a style
description: Remove a style you no longer need, and see what happens to the members, forums and child styles that use it.
type: how-to
covers:
  - acp-task:XF:delete-a-style
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

Delete a [style](../../../concepts/styles-and-languages/styles.md) when nobody needs that look for your board anymore. The [templates](../../../concepts/styles-and-languages/templates.md) and [style properties](../../../concepts/styles-and-languages/style-properties.md) customized in it are deleted too. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

If you only want to stop members choosing the style, [turn off user selection](./let-members-choose-a-style.md) for it instead.

## Before you start

- **Keep a copy.** [Export the style as an archive](./export-a-style.md) in case you want it again. A [backup of your board](../../../installing/back-up-and-move/back-up.md) also contains it.
- **Check that it isn't the default style.** XenForo refuses to delete the default style, or the only style. [Set another default style](./set-the-default-style.md) first.
- **Check for child styles**, which are indented below it in the list. They're kept and move up to the deleted style's parent, but they lose everything they [inherited](../../../concepts/styles-and-languages/style-inheritance.md) from the deleted style.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**.

2. Select the delete icon at the end of the style's row. XenForo asks you to confirm.

   :::danger
   Deleting a style permanently deletes its customizations and any files that were installed with it from an archive. This can't be undone.
   :::

3. Select **Delete**.

What used the style changes straight away:

- **Members** who had chosen it see the default style.
- **Forums and other [nodes](../../../concepts/forums/index.md)** that were [set to use it](../../forums-and-content/nodes/use-a-different-style-in-a-node.md) show each visitor's own style.
- **Emails** use the default style, if the deleted style was your **Default email style**.

If the style came with files that you copied to the server yourself, they're still there. Remove them if nothing else uses them.

## Check that it worked

The style is no longer listed at **Appearance > Styles & templates > Styles**. If it had child styles, look at a page in each of them.

## Undo the change

There's no way to bring a deleted style back from within XenForo. If you exported it, [import the file](./import-a-style.md) as a new style. If it had a parent style, choose that parent during the import, because the file doesn't record it. Then:

- Members have to choose the style again.
- Set it again on any forums that used it, and as your **Default email style** if it was that.
- For each style that was its child, select the style's title in the list and set **Parent style** to the imported style.

## Related

- [Set the default style](./set-the-default-style.md)
- [Let members choose a style](./let-members-choose-a-style.md)
- [Revert customizations in a style](./revert-a-styles-customizations.md): remove a style's changes but keep the style
