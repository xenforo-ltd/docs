---
title: Set upload limits and storage quotas
description: Limit file size, image dimensions, allowed file extensions and each group's total storage.
type: how-to
covers:
  - acp-task:XFMG:set-upload-limits
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

The [Media Gallery](../index.md) has its own upload limits, separate from those for files attached to posts. You set the largest file, the largest image and each member's total storage with [permissions](../../../concepts/groups-and-permissions/permissions.md), so they can differ between [user groups](../../../concepts/groups-and-permissions/user-groups.md). The file extensions are the same for everyone. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md) for the limits, and **Manage options** for the extensions.

:::warning
A new installation of the Media Gallery sets no limits. Until you set them, members who can upload can use any amount of storage.
:::

## Before you start

Your server has its own maximum size for an upload, and a higher limit in XenForo has no effect. On a self-hosted board, [check the server environment](../../../installing/install/check-server-environment.md): the maximum is the lower of PHP's `upload_max_filesize` and `post_max_size`.

## Steps

The limits and the extensions are on different pages of the admin control panel.

### Set the limits for a user group

1. Go to **Groups & permissions > Permissions > User group permissions**.

2. Select the group. For a limit that applies to every member, that's **Registered**.

3. Under **XFMG: Upload quotas**, enter the limits:

   - **Maximum allowed storage (MB)**: the total size of all the files a member has in the gallery
   - **Maximum file size (MB)**: the largest single file. Unlike the limit for attachments, this is in MB. It doesn't stop large MP4, M4V, MOV or WebM videos: for those, only the storage quota and your server's own upload limit apply.
   - **Maximum image width** and **Maximum image height**: in pixels. XenForo scales a larger image down to fit.

4. Select **Save**.

A member in several groups gets the highest limit any of them gives, and **Unlimited** beats any number. A result of 0 also means no limit, so you can't use 0 to stop uploads. [Take away the permission to add media](./set-up-gallery-permissions.md) instead.

To use a different file size or image size in one category, [set category permissions](./set-category-permissions.md). The storage limit always covers the whole gallery.

### Choose the allowed file extensions

1. Go to **Setup > Options > XenForo Media Gallery**.
2. Edit **Allowed image extensions**, **Allowed video extensions** and **Allowed audio extensions**. Write each extension in lowercase without the dot, on its own line or with a space between them. Keep `webp` in the image list if your board [optimizes images](../../../running/forums-and-content/attachments/optimize-images.md), which converts them to that format.
3. Select **Save**.

Adding an extension lets the file be uploaded, but it doesn't make the format work. Without [FFmpeg](./set-up-ffmpeg.md), a separate program that converts video and audio, the gallery refuses video that isn't H.264 in an MP4-style file, and audio that isn't MP3.

## Check that it worked

Log in as a member of the group, select **Media** in the board's navigation, then **Add media**, and choose a category or album. The page shows **Max. file size**, **Remaining storage** and the other limits you set, beside or below the upload buttons. A limit that isn't shown is unlimited. Point to an icon beside **Allowed types** to see its extensions.

New limits apply only to new uploads. Members who are already over their storage limit keep their files but can't upload more.

## Undo the change

Select **Unlimited** for a limit you no longer want, or put back the extension you removed. The [options reference](../reference/options.md) lists the original extensions.

## Related

- [Upload limits and storage quotas](../concepts/storage-quotas.md): what counts toward a member's storage
- [Choose a category's media types](./choose-allowed-media-types.md): accept only images in a category, for example
- [Set attachment limits](../../../running/forums-and-content/attachments/set-attachment-limits.md): the limits for files attached to posts
- [Set user group permissions](../../../running/members/groups-and-permissions/set-user-group-permissions.md)
