---
title: Install a style
description: Install a style from an XML file or an archive (ZIP) as a new style or over an existing one.
type: how-to
covers:
  - acp-task:XF:import-a-style
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

A [style](../../../concepts/styles-and-languages/styles.md) is a complete look for your board. If someone else made one, or you [exported one](./export-a-style.md) from another board, you install it by importing its file. You can add it as a new style, or import a newer version over the one you have. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- If you're updating a style you've already installed, [export it](./export-a-style.md) as an archive first, so that you can go back to it.
- Find the file to import. It's one of these:
  - **An archive**: a ZIP file that holds the style and its images. It has a file called `style.xml` at its top level.
  - **An XML file**: the style's settings and [templates](../../../concepts/styles-and-languages/templates.md) only. If the style has images or other files, copy them to your board's server first, in the folders the style's maker gives.
- If the download contains instructions and several files, extract it on your computer and look for the archive or XML file inside.
- If the style is made for an [add-on](../../../concepts/board/add-ons.md), [install the add-on](../../system/add-ons/install-an-add-on.md) first.

:::note[XenForo Cloud]
On XenForo Cloud, you can't copy a style's files to the server yourself. If the style has images, use the archive.
:::

## Steps

### Add it as a new style

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**.
2. Select **Import** at the top of the page.
3. In **Import from uploaded XML or archive file**, choose the file. If the label mentions only XML, your server can't read ZIP files. Ask your host to turn on `ZipArchive` support in PHP.
4. Under **Import as**, leave **Child of style** selected. Leave **(No parent)** in its menu, unless the maker says that the style needs a [parent style](../../../concepts/styles-and-languages/style-inheritance.md). In that case, choose the parent.
5. Select **Import**. XenForo rebuilds your styles, then shows the list with the new one in it.

The file decides whether members can choose the style straight away. To hide it while you check it, select the style's title, clear **Allow user selection** and select **Save**.

To change an installed style, [create a child of it](./create-a-style.md) and work there. You can then update the original without losing your changes.

### Update a style you've already installed

Importing over a style keeps its title, its parent, and the members and forums that use it. If you installed the style from an archive, update it from an archive too. An XML file doesn't bring the images with it.

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**, then select **Import**.

2. Choose the new file.

3. Under **Import as**, select **Overwrite style**, then choose the style to update.

   :::danger
   The file replaces what's in the style. Templates and [style properties](../../../concepts/styles-and-languages/style-properties.md) you changed in that style, including your CSS in its `extra.less` template, are overwritten or removed. The only way back to the style as it was is a copy you exported.
   :::

4. Select **Import**.

### If XenForo refuses the file

| Message | What to do |
| --- | --- |
| "File is not a valid style archive." | The ZIP file has no `style.xml` at its top level. Extract it and look for the style's file inside. |
| "This style XML file was not built for this version of XenForo." | Get a version of the style made for XenForo 2.3. |
| "This XML file relates to a particular add-on that is not installed. The add-on should be installed first." | Install the add-on, then import the style again. |
| "This XML file is based on a newer version than you have installed. This may cause errors or unexpected behavior." | Upgrade XenForo, or the add-on that the style is for, then import the style again. |
| "The title of the style you're importing differs from the style you're overwriting. Is this the correct style?" | Check that you chose the right style to overwrite. |

**Skip import checks** turns off the last three checks. Select it only when you know why the message appears, for example because you renamed the installed style.

## Check that it worked

On the board, [choose the style](../../../using/settings/choose-a-style.md) and look at a few pages. As an administrator, you can choose it even if members can't. If images are missing, check the style's [asset locations](./set-a-styles-asset-locations.md), which say where its files are.

## Undo the change

To remove a new style, [delete it](./delete-a-style.md). To go back after an update, import the archive you exported and overwrite the same style with it.

## Related

- [Set the default style](./set-the-default-style.md): show the style to guests and to members who haven't chosen one
- [Let members choose a style](./let-members-choose-a-style.md)
- [xf commands](../../../reference/commands/xf.md): `xf:style-archive-import` does the same on a self-hosted board's command line
