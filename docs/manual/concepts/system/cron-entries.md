---
title: How cron entries run
description: How XenForo runs scheduled tasks such as daily clean-up, promotions and sitemaps, and why they depend on visitor traffic or the job runner.
type: explanation
covers:
  - concept:XF:cron-entries
replaces:
  - /manual/common-concepts/cron
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A cron entry is a task that XenForo runs on a schedule, such as ending bans that have run out or clearing old records every night. The name comes from cron, the scheduler on many web servers, but cron entries belong to XenForo and are listed in the admin control panel under **Tools > Cron entries**. They work without any attention. Administrators need to understand them when a scheduled task runs late, or not at all.

## What cron entries do

XenForo comes with a set of cron entries, and [add-ons](../board/add-ons.md) can bring their own. These are some of XenForo's:

| Cron entry | When it's due (UTC) | What it does |
| --- | --- | --- |
| **Rebuild forum statistics** | Every 10 minutes | Updates the board's totals of [threads, posts](../content/threads-and-posts.md) and members |
| **User group promotions** | Hourly, at 20 minutes past | Applies [promotions](../groups-and-permissions/user-group-promotions.md) to members who were active in the last two hours |
| **Delete expired bans** | Hourly, at 45 minutes past | Ends bans that have reached their end date |
| **Daily clean up** | Every day at 03:00 | Removes old drafts, old search results and some log entries, among other things |
| **Rebuild sitemap** | Monday, Wednesday and Friday at 05:37 | Updates the list of pages the board offers to search engines |

[Cron entries](../../reference/cron-entries.md) lists all of them.

## Why a task can run late

The time on a cron entry is the earliest it can run, not a promise. XenForo can't start by itself at 03:00: something has to trigger it. Cron entries run as part of the [job queue](./background-jobs.md), so they share its trigger. By default, that's a visitor opening a page. If your board has no visitors between 02:50 and 07:15, the 03:00 clean-up runs at about 07:15.

A task that was missed several times runs once when the trigger comes, not once for each time it missed. Its next run is then worked out from the current time.

On a busy board you won't notice any of this. On a quiet board where timing matters, a self-hosted board can use its server's own scheduler as the trigger: see [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md). That's one server cron job for the whole board. You don't need one for each cron entry.

:::note[XenForo Cloud]
On XenForo Cloud, the trigger is set up for you, so there's no server cron job to create.
:::

Schedules use the UTC time zone, whatever time zone you or the board use. The list of cron entries shows each entry's **Next run** in your own time zone, so the two can look different.

## What waiting for the schedule means

Some changes on the board happen only when their cron entry runs. A ban that ends at 14:00 keeps the member out until **Delete expired bans** next runs, at 14:45 or soon after. Likewise, a member who earns a promotion while browsing the board waits for the next hourly run.

If you don't want to wait, you can run an entry yourself. You can also turn an entry off, which stops its task completely: with **Delete expired bans** off, bans that should have ended stay in place. [Manage cron entries](../../running/system/logs-and-maintenance/manage-cron-entries.md) covers both.

An add-on's cron entries don't run while the add-on is disabled. If a task fails, XenForo records the error in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md), continues with the other entries, and tries the failed one again at its next scheduled time.

## Related

- [Manage cron entries](../../running/system/logs-and-maintenance/manage-cron-entries.md): see when each one runs next, run it now, or turn it off
- [Background jobs and the job queue](./background-jobs.md)
- [Scheduled jobs aren't running](../../troubleshooting/errors/jobs-not-running.md)
- [Cron entries](../../reference/cron-entries.md): every entry that comes with XenForo
