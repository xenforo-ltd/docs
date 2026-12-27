---
title: View board statistics
description: Draw a graph of registrations, active members, threads, posts and other activity by day, week or month.
type: how-to
covers:
  - acp-task:XF:view-board-statistics
  - acp-navigation:XF:stats
  - route:XF:admin:stats
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

The statistics page draws graphs of what happens on your board: registrations, active members, [threads, posts](../../../concepts/content/threads-and-posts.md), [reactions](../../../concepts/content/reactions.md) and more. Use it to see whether the board is growing, or what a change did to activity. You need to be an administrator with the **View statistics** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

XenForo records each day's figures shortly after the day ends, at 00:30 UTC. Days run from midnight to midnight UTC, whatever time zone your board uses, so today's figures aren't there yet.

## Steps

1. In the admin control panel, go to **Logs > Statistics**. The graph shows posts and post reactions for each day of the last month.
2. In the form below the graph, set **Grouping** to **Daily**, **Weekly** or **Monthly**. For periods of more than a few months, weekly or monthly is easier to read.
3. If you chose weekly or monthly, set **Display values type**:
   - **Daily averages** shows the average for one day in that week or month.
   - **Totals** shows the whole week or month added up.
4. Under **Display statistics**, select what to show. You can show up to 15 at once. If one line is much higher than the others, show the smaller ones on their own.
5. In **Date range**, enter the first and last day, then select **Show**. To include the latest figures, choose a period such as **One year ago** from **Date presets:** instead. The graph changes as soon as you choose it, so make your other choices first.
6. For the exact numbers, select **Raw statistics** below the graph. This table always shows daily averages, even when the graph shows totals.

## What the figures count

| Statistic | What it counts |
| --- | --- |
| **User registrations** | Accounts created that day |
| **Users active** | Members who used the board in the 24 hours before the figure was recorded. Guests aren't counted. |
| **Threads**, **Posts**, [**Profile posts**](../../../using/profiles/post-on-profiles.md), **Profile post comments** | New content that was visible when the figure was recorded, so not content that was deleted or awaiting approval |
| **Post reactions**, **Profile post reactions**, **Profile post comment reactions** | Reactions given that day |
| [**Direct messages**](../../../using/direct-messages/index.md), **Direct message replies** | Conversations started, and all messages sent in them, including the first |
| [**Attachments**](../../../concepts/system/attachments-and-file-storage.md), **Attachment disk usage (MB)** | Files uploaded that day that were attached to content when the figure was recorded, and their total size |

[Add-ons](../../../concepts/board/add-ons.md) such as Media Gallery and Resource Manager add their own.

A figure isn't changed when content from that day is deleted later. For **Users active** over a longer period, use **Daily averages**: **Totals** counts the same member once for every day they visited.

## Check that it worked

The heading above the graph shows the grouping and dates, and the key names each line. If a run of past days is at zero although the board was busy, [rebuild the daily statistics](./rebuild-daily-statistics.md).

## Related

- [Read the admin control panel dashboard](../admin-control-panel/read-the-dashboard.md): graphs of the last 30 days
- [How cron entries run](../../../concepts/system/cron-entries.md): the scheduled tasks that record the figures
- [Create a member statistic](../../members/profiles-and-trophies/create-a-member-statistic.md): lists of top members for everyone to see
