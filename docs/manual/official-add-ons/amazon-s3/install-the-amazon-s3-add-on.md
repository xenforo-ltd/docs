---
title: Remove the Amazon S3 add-on
description: XenForo 2.3 doesn't need the Amazon S3 add-on. Check whether your board still has it, and remove it.
type: how-to
covers:
  - acp-task:XFAws:install
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You don't need to install this [add-on](../../concepts/board/add-ons.md) on XenForo 2.3. Amazon S3 SDK for XenForo contains the code library that connects a board to [Amazon S3 or a similar storage service](./index.md), and XenForo 2.3 includes that library. To set up storage, go straight to [Store files in Amazon S3](./store-files-in-amazon-s3.md).

If you installed the add-on on XenForo 2.2 and have since upgraded, remove it. While it's enabled, XenForo uses the add-on's copy of the library, which XenForo upgrades don't update. You need to be an [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** admin permission.

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md).
- Finish the [upgrade to XenForo 2.3](../../installing/upgrade/index.md) first. XenForo 2.2 doesn't include the library, so a 2.2 board that stores files remotely stops working without the add-on.

## Steps

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Add-ons > Add-ons**.
2. Under **Installed add-ons**, look for **Amazon S3 SDK for XenForo**. If it isn't there, you have nothing to do.
3. [Uninstall the add-on](../../running/system/add-ons/uninstall-an-add-on.md). It has no settings or data of its own, so nothing is lost.

Leave the storage settings in `src/config.php` as they are. They work the same way without the add-on.

## Check that it worked

Open a page with avatars, then upload an attachment and open it. If something fails, look for a new entry under **Logs > Errors > Server error log** in the admin control panel, which needs the **View logs** admin permission.

## Undo the change

If you still have the add-on's files, you can [install it again](../../running/system/add-ons/install-an-add-on.md). It doesn't add anything to XenForo 2.3.

## Related

- [Remote file storage with Amazon S3](./index.md)
- [Store files in Amazon S3](./store-files-in-amazon-s3.md)
- [Amazon S3 settings in config.php](./s3-storage-settings.md)
