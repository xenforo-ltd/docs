---
title: Back up now
description: Start an extra backup of your XenForo Cloud board, for example before you install an add-on or make a large change.
type: how-to
covers:
  - acp-task:XF:cloud-back-up-now
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

XenForo Cloud [backs up your board](./index.md) twice a day. You can also start a backup yourself, so that you have an up-to-date copy of your [board](../../concepts/board/index.md) before you install an [add-on](../../concepts/board/add-ons.md), delete a lot of content or upgrade. You do this in the [admin control panel](../../running/system/admin-control-panel/index.md), and you need the **Cloud: Manage backups** [administrator permission](../cloud-administrator-permissions.md).

## Steps

1. Go to **Setup > XenForo Cloud > Backups**.
2. Select **Backup now**. A window named **Start a backup now** opens.
3. Select **Confirm**. The page reloads without a message, and the backup is requested.

There's also a **Backup now** button on the control panel's home page, under **Recent backups**, once your board has at least one backup.

## Check that it worked

:::warning[Unconfirmed]
How long a backup you start yourself can be downloaded hasn't been confirmed. If you need to keep it, [download it](./download-a-backup.md) as soon as it's complete.
:::

Wait a few minutes, then reload **Setup > XenForo Cloud > Backups**. Your backup is at the top of the list, with the time it started. It's finished when its **Status** is **Complete**. Wait for that before you make the change you're backing up for.

If you see an error that starts "An error occurred" or "An exception occurred" after you select **Confirm**, the backup may not have been requested. Try again later. If the message keeps appearing, or your backup is marked **Failed**, [contact support](../../account/customer-area/contact-support.md).

## Related

- [Check your backups](./check-your-backups.md): what each status means
- [Download a backup](./download-a-backup.md)
- [Set the time of your daily backups](./set-the-backup-time.md)
