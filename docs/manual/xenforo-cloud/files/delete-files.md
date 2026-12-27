---
title: Delete files and folders
description: Permanently delete a file, or a folder and everything in it, from the XenForo Cloud file manager.
type: how-to
covers:
  - acp-task:XF:cloud-delete-files
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Delete an image you no longer use, or a whole folder, from the [file manager](./index.md) of your XenForo Cloud board. You need to be an administrator with the **Cloud: Access file manager** [admin permission](../cloud-administrator-permissions.md).

## Before you start

- Save a copy of anything you might want again. To save one file, [open its full URL](./get-a-file-url.md) and save the image from your browser. The file manager can't download a whole folder.
- Check where the file is used, such as in a [template](../../concepts/styles-and-languages/templates.md), a page or an advertisement. XenForo doesn't warn you that a file is in use, and its image will be missing wherever it was shown.

## Steps

1. In the admin control panel, go to **Setup > XenForo Cloud > File manager**.

2. Open the folder that contains the file or folder you want to delete. You can't delete a folder while you're in it, so select **Up one level** first if you need to.

3. Select the three dots beside the file or folder, in the **Actions** column, then select **Delete file** or **Delete folder**.

4. Read the name in the message. For a folder, select its name to see what's inside; it opens in a new tab.

   :::danger
   Deleting a folder also deletes every file and folder inside it. You can't recover a deleted file or folder.
   :::

5. Select **Delete**.

## Check that it worked

XenForo returns to the folder you were in, and the file or folder is no longer listed. Then open the pages that used the image, and remove or replace it there.

## Undo the change

You can't undo this in the file manager. If you kept a copy, [upload it](./upload-files.md) to the same folder with the same name. It gets the same URL, so pages that used it work again, unless [image optimization](../../concepts/system/attachments-and-file-storage.md) changes its ending to `.webp`. For a folder, [create it again](./organize-file-folders.md) with the same name first.

## Related

- [XenForo Cloud backups](../backups/index.md)
- [Upload files with the file manager](./upload-files.md)
