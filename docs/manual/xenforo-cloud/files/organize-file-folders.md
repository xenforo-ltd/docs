---
title: Organize files into folders
description: Create folders in the XenForo Cloud file manager, move between them, and see the limits on names and nesting.
type: how-to
covers:
  - acp-task:XF:cloud-organize-file-folders
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Create folders in the [file manager](./index.md) of your XenForo Cloud board to keep related images together, such as one folder for sponsors' logos and one for event banners. You need to be an administrator with the **Cloud: Access file manager** [admin permission](../cloud-administrator-permissions.md).

## Before you start

Plan the folders before you upload much. You can't rename a folder or move a file to another one, and a file's URL includes the names of its folders. To move a file, you upload it to the new folder, update every place that uses its URL, then delete the old copy.

## Steps

1. In the admin control panel, go to **Setup > XenForo Cloud > File manager**. It opens at the top folder, `files`.

2. Open the folder that the new one should go inside:

   - Select a folder in the list on the left. The plus sign beside a folder shows the folders inside it. On a narrow screen, select the folder name at the top of the page to open the list, under **Jump to folder**.
   - Or select a folder's name in the table of files. **Up one level** takes you back.

3. Select **New folder**. If the button isn't there, you're 10 folders below `files`, which is as deep as folders can go.

4. In **Folder name**, enter a name of up to 25 characters. Use only the letters a to z, in capitals or lowercase, numbers, hyphens (`-`) and underscores (`_`). Spaces aren't allowed.

5. Select **Submit**.

## Check that it worked

XenForo opens the new folder, which says "This folder is empty." If you see files instead, a folder with that name already existed and XenForo has opened it.

## Undo the change

[Delete the folder](./delete-files.md).

## Related

- [Upload files with the file manager](./upload-files.md)
- [Get the URL of an uploaded file](./get-a-file-url.md)
