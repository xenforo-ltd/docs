---
title: Check your backups
description: See when your XenForo Cloud board was last backed up, whether each backup finished, and why one failed.
type: how-to
covers:
  - acp-task:XF:cloud-view-backups
  - customer-area:XF:cloud-backups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

XenForo Cloud [backs up your board](./index.md) twice a day. Check the list of backups from time to time, or before a large change, to make sure that recent ones finished. You can do this in your [board](../../concepts/board/index.md)'s [admin control panel](../../running/system/admin-control-panel/index.md) as an administrator, or in the [customer area](../../account/customer-area/index.md) on xenforo.com as the customer who holds the subscription.

## Before you start

Any administrator can see the list in the admin control panel. To open a backup's details there, you need the **Cloud: Manage backups** [permission](../cloud-administrator-permissions.md).

## Steps

### In the admin control panel

1. Go to **Setup > XenForo Cloud > Backups**. The newest backup is at the top. The 10 most recent are also on the control panel's home page, under **Recent backups**.

2. Read the row for each backup:

   | Column | What it shows |
   | --- | --- |
   | **Status** | **Complete**, **Failed**, or the stage that a running backup has reached: **Starting**, **Database dump** or **Backup** |
   | **Start date** | When the backup started |
   | **Complete date** | When it finished, or **N/A** if it hasn't |
   | **Backup size** | The size of the backup |

3. To see more about a backup, select **View** in its row. If something went wrong, the reason is next to **Error message**. **Snapshot ID** is the backup's own reference, which identifies it if you contact support. You can ignore **Raw summary**, which is technical output.

### In the customer area

Use this when you can't open your board's admin control panel.

1. Log in to the [customer area](https://xenforo.com/customers/) with your xenforo.com customer account.
2. Under **Cloud sites**, find your board by its address.
3. Select the **Recent backups** tab. It lists the 14 most recent backups, with the same columns.
4. To see a backup's details, select **View** in its row.

You can't start or download a backup from the customer area.

## Check that it worked

Your backups are healthy if the newest one started within the last day, and the ones before it are **Complete**. Scheduled backups start at your [chosen hour](./set-the-backup-time.md), or 12 hours from it.

If a backup is marked **Failed**, open it and note the error message, then [start another one](./back-up-now.md). If that fails too, or no recent backup is listed, [contact support](../../account/customer-area/contact-support.md) with the start date and the error message.

## Related

- [Download a backup](./download-a-backup.md)
- [Set the time of your daily backups](./set-the-backup-time.md)
- [Manage your Cloud subscription](../subscription/manage-your-subscription.md): the other details in the customer area
