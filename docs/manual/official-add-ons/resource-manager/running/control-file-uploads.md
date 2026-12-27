---
title: Control which files can be uploaded
description: Set allowed extensions, file size and number of files for resource downloads.
type: how-to
covers:
  - acp-task:XFRM:configure-file-uploads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

Members who share something to download in the [Resource Manager](../index.md) can upload the files to your board. Three [options](../../../concepts/board/options.md) decide which types of file they can upload, how large each one can be and how many a download can have. At first, a file can be up to 2,048 KB (2 MB), which is small for many downloads. To change the options, you need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The limits are the same for every member and every [category](../concepts/categories.md). To accept no uploaded files at all in a category, [change the resource types it allows](./choose-category-features.md) instead.

## Before you start

Your server has its own maximum size for an upload, and a higher limit in XenForo has no effect. On a self-hosted board, [check the server environment](../../../installing/install/check-server-environment.md): the maximum is the lower of PHP's `upload_max_filesize` and `post_max_size`.

:::warning
The size limit doesn't apply to video. If you add a video extension, such as `mp4`, members can upload video files of any size that your server accepts.
:::

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Options > XenForo Resource Manager**.
2. In **Maximum resource file size (KB)**, enter the largest size for one file. 1 MB is 1,024 KB, so enter `20480` for 20 MB. `0` means no limit.
3. In **Maximum number of resource files**, enter how many files one [version](../concepts/versions-and-updates.md) of a resource can have. It starts at 5.
4. In **Allowed resource file extensions**, list the types of file to accept, such as `zip`. Put each on its own line or leave a space between them, and leave out the dot. Keep `webp` in the list if your board [optimizes images](../../../running/forums-and-content/attachments/optimize-images.md): images are converted to that format as they're uploaded, and refused if it isn't allowed.
5. Select **Save**.

An image offered as a download is also scaled down to fit **Maximum attachment image dimensions**, one of the board's [attachment limits](../../../running/forums-and-content/attachments/set-attachment-limits.md). To let members share full-size images, ask them to put the images in a ZIP file. Images shown in a resource's description or updates follow the attachment limits too, not the options on this page, except that their extensions are fixed.

## Check that it worked

On the board, start to [add a resource](../publishing/add-a-resource.md) in a category that accepts uploaded files. Under **Uploaded files**, select **Attach files** and choose a file that the old limits refused. It should appear in the list. You can then leave the page without saving the resource.

A file that breaks a limit gets one of these messages:

- "The uploaded file is too large."
- "The uploaded file does not have an allowed extension.", followed by the extensions that are allowed
- "You may only attach 5 files.", with your own number

Files that members have already uploaded stay available, even if they break the new limits.

## Undo the change

Put the old values back. The [options reference](../reference/options.md) lists the original ones.

## Related

- [Resource types](../concepts/resource-types.md): uploaded files, and the other forms a resource can take
- [Release a new version](../publishing/release-a-new-version.md): how authors replace their files
- [Set up resource permissions](./set-up-resource-permissions.md): who can add and download resources
- [Uploads fail or files are too large](../../../troubleshooting/features/uploads-fail.md)
