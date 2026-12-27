---
title: Read the admin control panel dashboard
description: Read the statistics, staff online, server report, add-on list and warnings on the admin control panel's home page.
type: how-to
covers:
  - acp-task:XF:read-the-dashboard
  - route:XF:admin:index
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The dashboard is the first page of the [admin control panel](./index.md). It shows what needs your attention, such as errors or a new version of XenForo, and how busy the [board](../../../concepts/board/index.md) has been. Any [administrator](../../../concepts/groups-and-permissions/administrators.md) can open it, but you see only the parts your [admin permissions](../../../concepts/groups-and-permissions/administrators.md) allow.

## Steps

1. Log in to the [admin control panel](./log-in.md), or select the house icon at the top left of any page in it.
2. Read the messages at the top, and deal with each one. If there are none, XenForo hasn't found a problem that you have permission to see. See [What the messages mean](#what-the-messages-mean).
3. Look through the blocks below. See [What each block shows](#what-each-block-shows). Select a block's heading to fold away one you don't need. Your browser remembers your choice. **Search for users** and **Statistics** don't fold.

## What the messages mean

| Message | What to do |
| --- | --- |
| "The following issues must be resolved as soon as possible" or "The following issues should be resolved" | Your license, or the details XenForo has for it, need attention. See [The upgrade check fails](../../../troubleshooting/installing-and-upgrading/upgrade-check-fails.md). |
| "XenForo `<version>` is now available" or "The following updates to official add-ons are now available" | [Upgrade XenForo](../../../installing/upgrade/index.md) or [the add-ons](../add-ons/upgrade-an-add-on.md). |
| "Server errors have been logged" | [Review the server error log](../logs-and-maintenance/review-server-error-log.md). The message stays until the log is empty. |
| "There are templates that may be outdated" | An upgrade changed [templates](../../../concepts/styles-and-languages/templates.md) that you've customized. [Merge the outdated templates](../../appearance/styles/templates/merge-outdated-templates.md). |
| "One or more add-ons currently have actions pending" | An [add-on](../../../concepts/board/add-ons.md) hasn't finished installing, upgrading or uninstalling. Wait a few minutes, then see [An add-on is stuck part-way](../../../troubleshooting/add-ons/add-on-stuck.md). |
| "There are scheduled jobs outstanding which have not run" | Reload the page after a minute. If the message is still there, see [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md). |
| "There are manual rebuild jobs awaiting completion" | Select **Continue running them**. See [Run outstanding jobs](../logs-and-maintenance/run-outstanding-jobs.md). |
| "There are `<number>` missing files or files with unexpected contents" | See [The file health check reports problems](../../../troubleshooting/installing-and-upgrading/file-health-check-problems.md). |
| "The following errors occurred while verifying that your server still meets the minimum requirements" | See [The server no longer meets requirements](../../../troubleshooting/installing-and-upgrading/requirements-no-longer-met.md). |
| "Full Unicode support has been enabled in config.php but your database is not set to support this" | [Convert the database to utf8mb4](../../../installing/maintenance/convert-to-utf8mb4.md). |
| "While an import is running sending the activity summary email to inactive users is disabled" | Nothing, until you [finalize the import](../../../official-add-ons/importers/finalize-an-import.md). |
| "Your old config file at `library/config.php` is still available" | The file is left from XenForo 1. Delete or rename it on the server. XenForo uses `src/config.php` instead. |
| "Mail has been disabled via config.php" | The board sends no email at all. See [Email settings in config.php](../../../installing/config/email.md). |
| "Code event listeners and extensions have been disabled via config.php" | Add-on code is turned off, normally to get past a broken add-on. See [An add-on has broken the board](../../../troubleshooting/add-ons/add-on-broke-the-board.md). |

## What each block shows

| Block | What it shows | Admin permission |
| --- | --- | --- |
| **Search for users** | A box to [find a member](../../members/users/find-a-member.md) by username, email address or IP address | **Manage users and moderators** |
| **Statistics** | Graphs of posts, threads, registrations and active members for the last 30 days, up to yesterday. Select the heading for [more statistics](../logs-and-maintenance/view-board-statistics.md). | **View statistics** |
| **Server environment report** | Versions and limits of the software on the server, and whether your PHP version is the recommended one | **View server information** |
| **Logged activity** | How many moderator actions, spam triggers, spam cleanings, bounced emails and payments there were in the last day, week and month. Select **View** to open that log. | **View logs** |
| **Staff online** | Members marked as staff who are on the board now | **View online staff** |
| **File health check results** | The last five [checks of XenForo's files](../../../installing/maintenance/check-file-health.md) | **Perform checks and tests** |
| **Installed add-ons** | Each add-on and its version, with a gear icon that opens its [options and controls](../add-ons/index.md) | **Manage add-ons** |

Between **Statistics** and the blocks below it, a row of icons opens each section of the admin control panel. A block with nothing to show, such as **Staff online** when no staff are on the board, is left out.

In the **Server environment report**, XenForo raises PHP's `memory_limit` to 128 MB if your server's own limit is lower. The report then shows `134217728`, which is 128 MB in bytes.

:::note[XenForo Cloud]
On XenForo Cloud, there's also a **Recent backups** block, and a **Backup options** block if you can change the backup time. **Backup options** doesn't fold. See [Check your backups](../../../xenforo-cloud/backups/check-your-backups.md).
:::

## Related

- [Set an administrator's permissions](../../members/staff/set-administrator-permissions.md): choose which blocks someone can see
- [Check for upgrades](../../../installing/upgrade/check-for-upgrades.md)
- [Check logs and maintain the board](../logs-and-maintenance/index.md)
