---
title: Server setup
description: Set up friendly URLs, the server cron job, caching, image processing and file storage on your server.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

A new [board](../../concepts/board/index.md) works without any extra server setup. The guides in this section change how your server and XenForo work together: the addresses of your pages, what runs in the background, what's kept in memory, and where files are stored. They're for administrators who run XenForo on their own server or web hosting.

Most of them need access to your server's files, and some need software that only your host can install. If you use shared hosting, ask your host what's available before you start.

## Page addresses and images

- [Set up friendly URLs](./set-up-friendly-urls.md): remove `index.php?` from your board's addresses. Do this early, before people share links to your board.
- [Choose GD or ImageMagick for images](./choose-image-library.md): choose the software that resizes avatars and makes thumbnails. The default works on every board, but doesn't keep resized GIFs animated.

## Quiet boards and scheduled work

By default, XenForo runs scheduled work, such as clean-ups, in [background jobs](../../concepts/system/background-jobs.md) that start when someone visits the board. If your board can go for hours without a visitor, or work must happen on time, [set up a server cron job to run jobs](./set-up-cron-job.md).

## Busy boards

A [cache](../../concepts/system/caching.md) keeps data in the server's memory so that XenForo doesn't have to fetch or build it for every visit.

- [Set up a cache with Redis or Memcached](./set-up-a-cache.md): store the data XenForo reads on every page. Do this one first.
- [Set up guest page caching](./set-up-guest-page-caching.md): store whole pages for visitors who aren't logged in.

## File storage

XenForo keeps uploaded files in two folders, `data` and `internal_data`. To put them on another disk, or outside the folder your web server publishes, [move the data and internal_data folders](./move-data-directories.md). To store them with a separate service instead, see [Remote file storage with Amazon S3](../../official-add-ons/amazon-s3/index.md).

Visitors must not be able to open `internal_data` from a web address. nginx and IIS ignore the files that protect it on Apache, so block it in the web server: see the [nginx](./set-up-friendly-urls.md#set-up-nginx) or [IIS](./set-up-friendly-urls.md#set-up-iis) instructions.

## Related

- [Server requirements](../install/server-requirements.md)
- [Edit config.php](../config/edit-config-php.md): several of these guides change this file
- [Email setup](../email/index.md)
- [Server maintenance](../maintenance/index.md)
