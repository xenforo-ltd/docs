---
title: Set the time of your daily backups
description: Choose the hour, in UTC, when XenForo Cloud makes its two daily backups of your board.
type: how-to
covers:
  - acp-task:XF:set-the-backup-time
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo Cloud [backs up your board](./index.md) twice a day, 12 hours apart. An administrator chooses the hour with one [option](../../concepts/board/options.md) in the [admin control panel](../../running/system/admin-control-panel/index.md). You might change the hour so that a backup is made after your board's busiest time of day.

## Before you start

- You need the **Manage options** [administrator permission](../cloud-administrator-permissions.md). To change the option on the home page, as the steps below do, you also need **Cloud: Manage backups**.
- Convert the hour you want to UTC, the standard time that world time zones are measured from. For example, 1 AM in New York in winter is 6 AM UTC. If your clocks change in summer, the backups move by an hour in your local time, because UTC doesn't change.

## Steps

1. Open the admin control panel's home page and find **Backup options**, below **Recent backups**.

2. In **Backup time of day (hour)**, enter a whole number from 0 to 23. The second backup is 12 hours from the first:

   | You enter | Backups are made at (UTC) |
   | --- | --- |
   | 0 | midnight and noon |
   | 6 | 6 AM and 6 PM |
   | 11 | 11 AM and 11 PM |

3. Select **Submit**.

Without **Cloud: Manage backups**, change the same option at **Setup > Options > Basic options**.

## Check that it worked

After the page reloads, **Backup time of day (hour)** shows your number. A day or two later, [check your backups](./check-your-backups.md): the start dates should match the hours you chose. The list shows them in your own account's [time zone](../../using/settings/change-your-preferences.md), not in UTC.

## Undo the change

Enter the earlier number again and select **Submit**.

## Related

- [Back up now](./back-up-now.md): make a backup without waiting for the next one
- [Schedule Cloud upgrades](../subscription/schedule-upgrades.md): choose the hour for maintenance, which is a separate setting
