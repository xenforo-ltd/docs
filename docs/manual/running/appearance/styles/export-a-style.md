---
title: Export a style
description: Export a style as XML or as an archive with its assets, to back it up or move it to another board.
type: how-to
covers:
  - acp-task:XF:export-a-style
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

Exporting saves a copy of a [style](../../../concepts/styles-and-languages/styles.md), your board's look, to a file on your computer. Do it before you make big changes to a style, or to use the style on another XenForo board. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Choose a format:

- **Archive**: a ZIP file with the style's customized [templates](../../../concepts/styles-and-languages/templates.md) and [style properties](../../../concepts/styles-and-languages/style-properties.md), and the files in its [asset locations](./set-a-styles-asset-locations.md), the folders where a style keeps its images and other files. Use this unless you have a reason not to.
- **XML**: the templates and style properties only. It records where the style's files are, but doesn't contain them.

Neither format includes:

- **Changes made in a parent style.** A [child style](../../../concepts/styles-and-languages/style-inheritance.md) exports only its own changes, and the file doesn't say what its parent was. Export the parent as well, or [include its changes](#include-the-parents-changes).
- **Images uploaded in the style's settings**, such as the logo. Save these from the board and [upload them again](./upload-a-style-image.md) on the other one.

## Steps

### Export from the admin control panel

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**.
2. Select the three dots in the style's row, then **Export as archive** or **Export as XML**. If there's no **Export as archive**, your server can't make ZIP files. Ask your host to turn on `ZipArchive` support in PHP.
3. Leave **Export from add-on** set to **(All)**. To export only the changes to one [add-on's](../../../concepts/board/add-ons.md) templates and style properties, choose the add-on.
4. Select **Export**. Your browser downloads a file named after the style, such as `style-Club-colors.zip`.

An archive can hold only certain types of file, which are listed at the top of the export form. If XenForo shows an error instead of downloading the archive:

- "One or more files do not have an allowed extension." The message ends with the names of the files. Move them out of the style's asset locations, or export as XML.
- "File/directory not found at path:" An asset location points to a file or folder that doesn't exist. Correct it in the style's [asset locations](./set-a-styles-asset-locations.md).

### Include the parent's changes

On a self-hosted board, you can export a child style together with everything it inherits from its parent styles, as one style. This needs the [command line](../../../installing/command-line/use-the-command-line.md).

:::note[XenForo Cloud]
On XenForo Cloud, you can't include the parent's changes, because it needs the command line.
:::

1. In the admin control panel, go to **Appearance > Styles & templates > Styles** and select the style's title. The number after the style's name in the page's address is its ID: `5` in `styles/club-colors.5/edit`.

2. On the server, in your board's folder, run this command with the ID:

   ```bash
   php cmd.php xf:style-archive-export <style-id> --independent=1
   ```

   The last line of the output says where the archive is:

   ```text
   Building archive.

   Archive copied to path: /var/www/example.com/style-Club-colors.zip
   ```

3. Move the archive to your computer. Don't leave it in your board's folder, where visitors may be able to download it.

## Check that it worked

[Import the file](./import-a-style.md) as a new style, on another board if you have one, and look at a few pages with it. Delete the extra style afterward.

## Related

- [Install a style](./import-a-style.md): use the exported file
- [Back up your board](../../../installing/back-up-and-move/back-up.md): a full backup includes every style
- [See what a style has customized](./see-what-a-style-has-customized.md): the templates and style properties that the export contains
- [xf commands](../../../reference/commands/xf.md): every option of `xf:style-archive-export`
