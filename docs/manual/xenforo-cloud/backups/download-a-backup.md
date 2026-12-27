---
title: Download a backup
description: Request a copy of a XenForo Cloud backup to keep yourself. The download link is emailed to the subscription holder.
type: how-to
covers:
  - acp-task:XF:cloud-download-backup
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

You can download a [XenForo Cloud backup](./index.md) of your [board](../../concepts/board/index.md), for example to keep a copy of your own or to [move to your own server](../../installing/back-up-and-move/move-off-cloud.md). An administrator requests it in the [admin control panel](../../running/system/admin-control-panel/index.md). XenForo then prepares the file, and emails a link to the owner of the XenForo Cloud account: the [customer area](../../account/customer-area/index.md) account on xenforo.com that holds the subscription.

## Before you start

- You need the **Cloud: Manage backups** [administrator permission](../cloud-administrator-permissions.md).
- The link goes to the account owner's email address, not to the administrator who asks for it. If that's someone else, tell them to expect it.
- If you need the board exactly as it is now, [back up now](./back-up-now.md) first, and wait until that backup is complete.

## Steps

1. Go to **Setup > XenForo Cloud > Backups**.
2. Find the backup you want by its **Start date**, then select **Download** in its row. If the row has no **Download** button, see [A backup can't be downloaded](./backup-download-unavailable.md).
3. Select **Confirm**. The page reloads without a message, and the download is requested. Request it only once: preparing the file can take a long time.
4. When the email "XenForo - Cloud backup download ready" arrives, open the link in it. The link stops working on the date given in the email, so download the file before then.

:::warning
Keep the file private. It contains your board's data, including your members' personal details. Anyone who has the link can download the file, so don't forward the email to people who shouldn't have a copy.
:::

## Check that it worked

You have a file whose name ends in `.tar.gz`, a compressed archive. Open it with an archive program to check that it downloaded completely. Inside are a `README.txt` file that explains how to restore your board, a `database` folder with a copy of your database, and an `upload` folder with files from your board.

If the email hasn't arrived after 24 hours, see [A backup can't be downloaded](./backup-download-unavailable.md).

## Related

- [Check your backups](./check-your-backups.md)
- [Move from Cloud to your own server](../../installing/back-up-and-move/move-off-cloud.md)
