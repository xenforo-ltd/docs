---
title: Attachments and file storage
description: Where XenForo stores uploaded files, how attachments link to content, and how thumbnails and image optimization work.
type: explanation
covers:
  - concept:XF:attachments-and-file-storage
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

An attachment is a file that a member uploads with something they write, such as a photo in a [post](../content/threads-and-posts.md). XenForo keeps the file itself in a folder on the server, and a record of it in the database. Administrators need to know where the files are to back up the board, move it, or work out what's using disk space.

## The two storage folders

XenForo keeps uploaded and generated files in two folders inside the folder it's installed in:

| Folder | Who can reach it | What it holds |
| --- | --- | --- |
| `data` | Anyone with a file's address, straight from the web server | Avatars, profile banners, attachment thumbnails, video and audio attachments, and images uploaded for styles |
| `internal_data` | Only XenForo | All other attachments, images saved by the [image proxy](./image-and-link-proxy.md), sitemaps, and files XenForo generates for its own use |

The web server must refuse direct requests for `internal_data`. XenForo includes an `.htaccess` file that does this on Apache and LiteSpeed; other web servers, such as nginx, need their own rule, which [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md) covers.

A backup needs both folders as well as the database. Without them, the database still lists the attachments, but the files are gone. See [Backups and moving your board](../../installing/back-up-and-move/index.md).

You can [move the folders](../../installing/server/move-data-directories.md) somewhere else on the server, or keep the files with a storage service by using the [Amazon S3 add-on](../../official-add-ons/amazon-s3/index.md).

:::note[XenForo Cloud]
On XenForo Cloud, you can't choose where files are stored, because that's set in `config.php`, which you can't edit.
:::

## How attachments link to content

Members can attach files to posts, [direct messages](../../using/direct-messages/index.md), profile posts and comments on profile posts, if their [permissions](../groups-and-permissions/permissions.md) allow it. Official [add-ons](../board/add-ons.md) use the same system for their own files.

When a member chooses a file, XenForo uploads it at once, before they've posted anything. The attachment is linked to the content only when they post. If they never do, XenForo deletes the file after 24 hours, or after the time that drafts are kept if that's longer.

After that, the attachment lasts as long as its content. Permanently deleting a post removes its attachments, and an hourly cleanup deletes the files. [Soft-deleting](../content/soft-and-permanent-deletion.md) a post keeps them, because the post can be restored.

## Who can open an attachment

XenForo stores each file under a number and a random key, not its original name. When someone opens an attachment in `internal_data`, XenForo first checks that they can see the content it belongs to, and, for posts and profile posts, that they have permission to view attachments.

Files in `data` don't go through that check. XenForo shows the address of a video or audio file only to people who can view it, but anyone they pass the address to can open the file. The small preview images of attached pictures are in `data` too, and XenForo shows them even to people who can read a post but can't open its attachments.

## Thumbnails

XenForo makes a small copy of each attached image, called a thumbnail, and shows it in place of the full image where space is short. **Attachment thumbnail dimensions**, under **Setup > Options > Attachments**, sets the length of its shorter side: 150 pixels by default, or 300 on XenForo Cloud. **Create retina thumbnails**, on by default, makes a second copy at twice the size for high-resolution screens.

A new size applies only to later uploads until you rebuild the thumbnails. See [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md). If an image has too many pixels for the server to process safely, XenForo keeps it without a thumbnail.

## Changes to uploaded images

XenForo may change an image as it's uploaded:

- **Rotation**: a photo that was taken sideways is turned the right way up.
- **Resizing**: an image larger than **Maximum attachment image dimensions** is scaled down to fit. By default, there's no limit.
- **Optimization**: if **Image optimization** is set to **Optimize images**, XenForo converts images to the WebP format, which some older browsers can't show. This also applies to avatars and profile banners. It's off by default.

In each case XenForo keeps only the changed version, not the original. GIFs are converted only if the server's image software can create animated WebP files, which PHP's built-in GD library can't (see [Choose GD or ImageMagick for images](../../installing/server/choose-image-library.md)). Turning optimization on doesn't affect existing images until you choose to [optimize those too](../../running/forums-and-content/attachments/optimize-images.md).

## Related

- [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md): file types, sizes and how many
- [Find and delete attachments](../../running/forums-and-content/attachments/find-and-delete-attachments.md)
- [Attach files and images](../../using/editor/attach-files.md): what members do
- [Attachment options](../../reference/options/attachment.md)
- [File settings in config.php](../../installing/config/file-storage.md)
