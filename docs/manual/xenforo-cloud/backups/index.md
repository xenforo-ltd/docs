---
title: XenForo Cloud backups
description: When your board on XenForo Cloud is backed up, where the backups are listed, and what you can do with them.
type: explanation
covers:
  - concept:XF:cloud-backups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A backup is a copy of your [board](../../concepts/board/index.md) from one moment, kept in case something goes wrong. On XenForo Cloud, XenForo's hosted service, your board is backed up twice a day without you setting anything up. These pages are for the administrators of a Cloud board, and for the person who holds its subscription.

## The daily backups

:::warning[Unconfirmed]
How long each backup can be downloaded hasn't been confirmed. If you need to keep a backup, download it as soon as it's complete.
:::

The two backups run 12 hours apart, every day. You choose the hour, so that they suit your board: see [Set the time of your daily backups](./set-the-backup-time.md).

You can also start an extra backup at any time, for example before you install an [add-on](../../concepts/board/add-ons.md) or make a large change. See [Back up now](./back-up-now.md).

XenForo's [Cloud service agreement](https://xenforo.com/cloud-service-agreement/) says that backups are kept for 28 days. To keep one for longer, [download it](./download-a-backup.md) and store it yourself.

## Where backups are listed

| Place | What it lists | Who sees it |
| --- | --- | --- |
| **Recent backups** on the home page of the [admin control panel](../../running/system/admin-control-panel/index.md) | The 10 most recent backups | Any administrator |
| **Setup > XenForo Cloud > Backups** in the admin control panel | Every backup on record, including ones you can no longer download | Any administrator |
| The **Recent backups** tab in the [customer area](../../account/customer-area/index.md) on xenforo.com | The 14 most recent backups | The customer account that holds the subscription |

To open a backup's details in the admin control panel, start one or download one, an administrator needs the **Cloud: Manage backups** [permission](../cloud-administrator-permissions.md).

[Check your backups](./check-your-backups.md) explains what the lists show.

## Restoring from a backup

Restoring means putting a backup in place of the board as it is now. Neither the admin control panel nor the customer area has a control for this. If you need your board restored, [contact support](../../account/customer-area/contact-support.md), and say which backup you want by its start date.

A restored board goes back to how it was when the backup was made, so anything posted since then is missing. If only a few [threads or posts](../../concepts/content/threads-and-posts.md) were deleted, check first whether a moderator can [undelete them](../../concepts/content/soft-and-permanent-deletion.md).

## Related

- [A backup can't be downloaded](./backup-download-unavailable.md)
- [Move from Cloud to your own server](../../installing/back-up-and-move/move-off-cloud.md): uses a downloaded backup
- [Back up your board](../../installing/back-up-and-move/back-up.md): for boards on your own server
