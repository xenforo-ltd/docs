---
title: Set a style's asset locations
description: Name the folders that hold a style's images, fonts and other files, so you can refer to them by name and export them with it.
type: how-to
covers:
  - acp-task:XF:set-a-styles-asset-locations
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

An asset location is a short name for a folder that holds files your [style](../../../concepts/styles-and-languages/styles.md) uses, such as images and fonts. [Templates](../../../concepts/styles-and-languages/templates.md) and [style properties](../../../concepts/styles-and-languages/style-properties.md) then use the name instead of the full path. You can move the folder and change its path in one place, and XenForo includes the files when you [export the style as an archive](./export-a-style.md).

This is mostly for people who design styles. For a logo or favicon (the small icon on a browser tab) alone, [upload the image](./upload-a-style-image.md) from its style property. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Put the files in a folder on your server. The examples here use `styles/riverside`, inside the folder where XenForo is installed. Don't use the `data` folder or XenForo's own `styles/default/xenforo` if you want to export the style, because XenForo refuses to put files from them in an archive.

:::note[XenForo Cloud]
You can't add files to the `styles` folder on XenForo Cloud. [Upload your images with the file manager](../../../xenforo-cloud/files/upload-files.md) and use its folder as the path, such as `data/files/riverside`. The names work in the same way, but you can't export a style as an archive while it has a location in `data/files`.
:::

## Steps

### Add a location

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Styles & templates > Styles**, then select the style's title.

2. In the empty row under **Asset locations**, enter an **Asset key**: the name you'll use, such as `riverside`. Use only letters, numbers and underscores.

3. In **Asset path** beside it, enter the folder's path from the folder where XenForo is installed, without a slash at the start: `styles/riverside`. Another empty row appears, for another location.

4. Select **Save**.

5. Use the location wherever you need a file from it. For a file named `banner.png` in the folder:

   | Where | Write |
   | --- | --- |
   | A style property that holds a path | `%ASSET:riverside%/banner.png` |
   | An HTML template | `<img src="{{ asset('riverside', 'banner.png') }}" alt="" />` |
   | A `.less` template, such as [`extra.less`](./add-custom-css.md) | `background-image: url("{{ asset('riverside', 'banner.png') }}");` |

### Use a different folder in a child style

A [child style](../../../concepts/styles-and-languages/style-inheritance.md) inherits its parent's locations. Its edit page shows them in fields you can't type in. To use another folder in the child, select the button beside the location (its tooltip is **Modify in this style**), change the **Asset path** and save. Everything that uses the name then takes its files from the child's folder, so give that folder files with the same names.

To go back to the parent's folder, select the button again and save.

## Check that it worked

Open a page of your board that uses one of the files, in the style you changed. If an image is missing, open its address in your browser: compare the path there with the folder and file name on the server, including capital letters.

## Undo the change

First change any templates and style properties that use the location, because they stop finding their files without it. Then open the style, clear the location's **Asset key** and **Asset path**, and save. The files stay on the server.

## Related

- [Add custom CSS to a style](./add-custom-css.md)
- [Install a style](./import-a-style.md): includes the files in an archive
- [Template functions A to D](../../../reference/templates/functions/functions-a-to-d.md): the `asset()` function
