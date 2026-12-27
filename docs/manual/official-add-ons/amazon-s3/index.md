---
title: Remote file storage with Amazon S3
description: Why you might keep avatars, thumbnails and other public files in online storage instead of on your web server, and what XenForo needs for it.
type: explanation
covers:
  - concept:XFAws:remote-file-storage
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This section is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo normally keeps uploaded files in folders on your web server. It can keep the public ones, such as avatars and the thumbnails of [attachments](../../concepts/system/attachments-and-file-storage.md), in Amazon S3 instead. S3 is an online service that stores files in containers called buckets, and charges for what you use. DigitalOcean Spaces and some other services work the same way. This section is for [administrators](../../concepts/groups-and-permissions/administrators.md) who can edit files on their board's server.

## Why use remote storage

- **Disk space.** Public files no longer take up space on the server.
- **More than one web server.** Every server that runs the board can use the same public files.
- **Less traffic to your server.** Browsers load avatars, thumbnails and other public files straight from the storage service.

In return, you depend on a second service and pay for it. XenForo also has to contact that service each time it saves or reads a file, which takes longer than using its own disk. If your server has enough space and copes with the traffic, you don't need this.

## What you can store remotely

XenForo has two main folders for files. This section covers moving `data`.

| Folder | What it holds | How visitors get the files |
| --- | --- | --- |
| `data` | Public files, such as avatars and attachment thumbnails | Straight from the storage service, once you've moved it |
| `internal_data` | Private files, such as most original attachments | Through your server, after XenForo checks that they're allowed to see them |

Keep `internal_data` on your server. If you need more room for it, you can [move it to another disk](../../installing/server/move-data-directories.md).

XenForo's own code and the icons in `data/local` always stay on the server. Your database isn't affected either.

## The Amazon S3 add-on

XenForo 2.3 can connect to S3 by itself. Earlier versions couldn't, so XenForo published an [add-on](../../concepts/board/add-ons.md) named Amazon S3 SDK for XenForo. All it contains is the code library that makes the connection, and XenForo 2.3 includes that library. If your board still has the add-on, [remove it](./install-the-amazon-s3-add-on.md).

There's no page for remote storage in the admin control panel. You turn it on in [`config.php`](../../installing/config/index.md), XenForo's settings file on the server.

## Set up remote storage

- **Copy the uploads you already have.** [Move existing files to remote storage](./move-existing-files.md) before you switch a board over.
- **Turn it on.** [Store files in Amazon S3](./store-files-in-amazon-s3.md) covers the bucket, the `config.php` lines and how to go back.
- **Look up a setting.** [Amazon S3 settings in config.php](./s3-storage-settings.md) lists each one, including those for other storage services.
- **Remove the old add-on.** [Remove the Amazon S3 add-on](./install-the-amazon-s3-add-on.md) explains why XenForo 2.3 doesn't need it.

## Backups

A copy of your board's folder no longer includes the files you store remotely. Back up the bucket as well when you [back up your board](../../installing/back-up-and-move/back-up.md).

## Related

- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md): what's in each folder
- [Move the data and internal_data folders](../../installing/server/move-data-directories.md): use another disk on the same server instead
