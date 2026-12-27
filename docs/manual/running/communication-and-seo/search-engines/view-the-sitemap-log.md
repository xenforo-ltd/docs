---
title: View the sitemap log
description: See when your board's sitemap was last built and how many pages it lists, and find out why it isn't updating.
type: how-to
covers:
  - acp-task:XF:view-the-sitemap-log
  - acp-navigation:XF:sitemapLog
  - route:XF:admin:logs/sitemap
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The sitemap log lists each time XenForo built the [XML sitemap](./set-up-the-xml-sitemap.md), the list of your board's pages that search engines read. Look at it to check that the sitemap is up to date, or when a search engine reports a problem with it. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Logs > Miscellaneous > Sitemap log**. The most recent build is at the top, and the sitemap in use is highlighted.

2. Read the entry:

   | Column | What it shows |
   | --- | --- |
   | **Start date** | When the build started |
   | **Completion date** | When it finished. **N/A** means it's still running, or stopped before the end. |
   | **Total files** | How many files the sitemap is split into. A new file starts after 50,000 addresses, or about 10 MB. |
   | **Total URLs** | How many addresses it lists |
   | **Compressed** | Whether the files are stored compressed, to save space |

3. To see the sitemap itself, select **Download sitemap** at the top of the page.

XenForo deletes entries after 60 days, except the one for the sitemap in use.

The log doesn't show whether a search engine has read the sitemap. For that, use the search engine's own tools for website owners.

## Check that it worked

On a board with the default settings, the highlighted entry is no more than a few days old, because the sitemap is rebuilt three times a week. If something looks wrong, work through these. Changing the sitemap options needs the **Manage options** admin permission, and rebuilding the sitemap also needs **Rebuild caches**.

- **There are no recent entries, or you see "There are no sitemap logs to display."** Check that **Automatically build sitemap** is selected in **Setup > Options > XML sitemap generation**. If it is, [scheduled jobs may not be running](../../../troubleshooting/errors/jobs-not-running.md).
- **The latest entry has stayed at N/A for hours.** Look for an error in the [server error log](../../system/logs-and-maintenance/review-server-error-log.md), then [rebuild the sitemap](./set-up-the-xml-sitemap.md#rebuild-the-sitemap-now). Until a build finishes, search engines get the previous sitemap.
- **Total URLs is 1.** Only the board's home page is listed, which usually means guests can't view the board. If that isn't what you want, check the [permissions](../../../concepts/groups-and-permissions/permissions.md) of the **Unregistered / Unconfirmed** [user group](../../../concepts/groups-and-permissions/user-groups.md).

## Related

- [Set up the XML sitemap](./set-up-the-xml-sitemap.md)
- [Control indexing of a forum](./control-search-engine-indexing-for-a-forum.md): why a thread might be missing from the sitemap
- [Logs](../../../concepts/system/logs.md): the other logs, and how long each is kept
