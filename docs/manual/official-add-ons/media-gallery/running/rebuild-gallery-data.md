---
title: Rebuild gallery data
description: Rebuild media items, albums, categories, thumbnails, posters, watermarks, user counts and storage quotas.
type: how-to
covers:
  - acp-task:XFMG:rebuild-gallery-caches
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 20
---

[XenForo Media Gallery](../index.md) stores things that would take time to work out for every page, such as [thumbnails](../concepts/thumbnails-and-posters.md) (small preview pictures) and the number of items in an album. It keeps them up to date by itself. Rebuild them when something is wrong, for example after an [import](../importing/index.md), or when you change a setting that applies only to new uploads, such as the thumbnail size. You need to be an administrator with the **Rebuild caches** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Before you sync [mirrored attachments](../concepts/attachment-mirroring.md) (files from forum posts that are copied into the gallery), make a backup. See [Back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [Back up now](../../../xenforo-cloud/backups/back-up-now.md).
- Find the tool you need in [What each tool does](#what-each-tool-does). There's no need to run them all.
- Before you rebuild thumbnails or posters, go to **Setup > Options > XenForo Media Gallery** and check that **Generate thumbnails** and **Generate posters** are still on. With them off, the rebuild removes the existing ones from video and audio items. [Set up FFmpeg for video and audio](./set-up-ffmpeg.md) explains these settings.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Tools > Data maintenance > Rebuild caches**.

2. Find the tool near the bottom of the page. The gallery's tools start with "XFMG:".

   :::danger
   **Sync attachment media mirroring** permanently deletes mirrored items, with their comments and ratings, if their forum is no longer mirrored to the gallery, or its category no longer accepts their media type. This can't be undone. The attachments in the posts stay.
   :::

3. Select **Rebuild now** under it.

4. Keep the page open until it says "Cache rebuilt successfully." Thumbnails, posters and watermarks can take a long time in a large gallery.

If you close the page early, the work stops. See [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md) to continue it.

## What each tool does

When you need several, run them in this order.

| Tool | What it does |
| --- | --- |
| **Rebuild media items** | Corrects each item's comment count, latest comment and rating |
| **Rebuild media thumbnails** | Makes the small preview pictures again, for example after you change **Maximum thumbnail dimensions**. For an [embedded item](../concepts/media-types.md), it fetches the picture from the other site again. If the site no longer has one, the item loses its thumbnail. |
| **Rebuild media posters** | Makes the larger pictures shown before a video or audio file plays. See [Thumbnails and posters](../concepts/thumbnails-and-posters.md). |
| **Update media watermarks** | Puts your present [watermark](../concepts/watermarks.md) on every image that already has one, in place of the old one. It does nothing while watermarking is off. |
| **Sync attachment media mirroring** | Makes the gallery match your [mirroring settings](./mirror-forum-attachments.md) for attachments that are already in posts. It can add, move or delete media items. |
| **Rebuild albums** | Corrects each album's numbers of items and comments, latest comment and rating |
| **Rebuild album thumbnails** | Makes each album's picture again from the thumbnails of the media in it |
| **Rebuild categories** | Corrects each category's numbers of items, albums and comments |
| **Rebuild user counts** | Corrects the numbers of media items and albums that each member has |
| **Rebuild user media quotas** | Adds up the size of each member's uploads again, which counts toward their [storage quota](../concepts/storage-quotas.md) |

## Use the command line

On a self-hosted board, five of the tools also have a command, which suits a large gallery better. [Run it in your board's folder](../../../installing/command-line/use-the-command-line.md):

```bash
php cmd.php xf-rebuild:xfmg-media-thumbs
```

The others are `xf-rebuild:xfmg-media-items`, `xf-rebuild:xfmg-albums`, `xf-rebuild:xfmg-album-thumbs` and `xf-rebuild:xfmg-user-counts`. See [Media Gallery commands](../reference/commands.md).

## Check that it worked

Open the page that showed the wrong number or picture, and reload it.

## Undo the change

There's nothing to undo for corrected numbers. If video thumbnails or posters disappeared, turn on **Generate thumbnails** or **Generate posters** and run the tool again. Media items that the sync deleted exist only in your backup.

## Related

- [Rebuild caches and counters](../../../running/system/logs-and-maintenance/rebuild-caches.md): the other tools on that page
- [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md): when searches miss gallery items
- [Video or audio uploads aren't processed](./video-uploads-fail.md)
