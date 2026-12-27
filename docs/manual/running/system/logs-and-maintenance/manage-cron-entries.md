---
title: Manage cron entries
description: See when XenForo's scheduled tasks run next, run one now, turn one off or change its schedule.
type: how-to
covers:
  - acp-task:XF:manage-cron-entries
  - acp-navigation:XF:cronEntries
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

A [cron entry](../../../concepts/system/cron-entries.md) is a task that XenForo runs on a schedule, such as ending expired bans or rebuilding the sitemap. You can run one early, turn one off or give it a different schedule. You need to be an administrator with the **Manage cron entries** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

[Cron entries](../../../reference/cron-entries.md) lists what comes with XenForo. [Add-ons](../../../concepts/board/add-ons.md) can bring their own, which show the add-on's name.

## Steps

All of these start in the admin control panel at **Tools > Cron entries**. The entry due soonest is at the top, and each one shows its **Next run** in your own time zone. That's the earliest it can run. On a quiet board it can be later: see [How cron entries run](../../../concepts/system/cron-entries.md).

### Run an entry now

1. Select the **Run now** icon (circular arrows) in the entry's row.
2. Select **Run now** to confirm.

The task does its real work, such as sending emails that are due. Its schedule doesn't change. You can also run an entry that's turned off, but not one that belongs to a disabled add-on.

### Turn an entry off or on

Select the switch in the entry's row. The change is saved straight away, and upgrades keep it.

While an entry is off, its task doesn't run on schedule. For example, with **Delete expired bans** off, bans that should have ended stay in place.

### Change when an entry runs

You can't edit the schedule of an entry that comes with XenForo or an add-on. Instead, add an entry of your own that does the same task, and turn the original off.

1. Select the original entry and note the two parts of its **Cron callback**, the code it runs. For **Rebuild sitemap**, they're `XF\Cron\Sitemap` and `triggerSitemapRebuild`.

2. Go back to the list and select **Add cron entry**.

3. Enter a **Cron entry ID** of up to 25 letters, numbers and underscores, such as `my_sitemap`, and a **Title**.

4. Enter the same two parts in **Cron callback**.

5. Set the schedule. To choose several values in a list, hold Ctrl (Command on a Mac) while you select them.

   - **Run on type of day**: choose days of the month or days of the week. **Any** means every day.
   - **Run at hours**: these are in UTC, not your own time zone.
   - **Run at minutes**: choose one value for once an hour. **Any** means every minute.

6. Leave **Allow cron entry to run automatically when scheduled** selected, then select **Save**.

7. In the list, turn the original entry off. Otherwise, both run.

Upgrades don't update your copy. After an upgrade, check that its **Cron callback** still matches the original's.

## Check that it worked

- After **Run now**, you should see "Cron entry was run successfully." Some entries, such as **Rebuild sitemap**, only start a [background job](../../../concepts/system/background-jobs.md), which can take longer to finish.
- An entry that's turned off no longer shows a **Next run**.
- Your own entry shows the **Next run** you expect, converted from UTC to your time zone.

:::note[XenForo Cloud]
On XenForo Cloud, **Send activity summary email** runs at a time of day set for your board, so its **Next run** doesn't match the hours on its form.
:::

## Undo the change

To turn an entry off or on again, select its switch. To go back to an original schedule after adding your own entry, select the delete icon in your entry's row and confirm, then turn the original entry on. You can't undo what a task did when it ran.

## Related

- [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md): if every **Next run** is in the past
- [Set up a server cron job to run jobs](../../../installing/server/set-up-cron-job.md): make cron entries run on time on a quiet board
- [Run outstanding jobs](./run-outstanding-jobs.md)
