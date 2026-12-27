---
title: Rebuild caches and counters
description: Correct wrong counts, last posts and other stored figures, and see what each tool on the Rebuild caches page does.
type: how-to
covers:
  - acp-task:XF:rebuild-caches
  - acp-navigation:XF:rebuildCaches
replaces:
  - /manual/maintenance/rebuild-caches
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

XenForo stores copies of things that would take time to work out for every page, such as the number of replies in a [thread](../../../concepts/content/threads-and-posts.md). It keeps these [caches](../../../concepts/system/caching.md) correct by itself. If one is wrong, for example after an import or a change made directly in the database, rebuild it: XenForo works it out again from the original content. You need to be an administrator with the **Rebuild caches** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Find the tool you need in [What each tool does](#what-each-tool-does). There's no need to run them all, or to run any regularly.
- If the table says that the tool replaces something, make a backup first. See [Back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [Back up now](../../../xenforo-cloud/backups/back-up-now.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Rebuild caches**.

2. Find the tool's section, and choose its options if it has any.

   :::danger
   Some tools replace data that only a backup can bring back, such as message counts that were set by hand. Check the table below before the next step.
   :::

3. Select **Rebuild now**. In **Clean up permissions**, the button is **Run**.

4. Keep the page open until it says "Cache rebuilt successfully." On a large board this can take a long time. Most tools have a **Cancel** button while they run. What's already rebuilt stays rebuilt.

If you close the page early, the work stops. After a few minutes, the **Rebuild caches** page shows "There are manual rebuild jobs awaiting completion." Select **Continue running them.** to go on from where it stopped.

On a self-hosted board, you can run many of these from a terminal instead, which suits a large board better. See [xf-rebuild commands](../../../reference/commands/xf-rebuild.md).

## What each tool does

| Tool | What it does |
| --- | --- |
| **Rebuild search index** | Makes content searchable again. See [Rebuild the search index](./rebuild-the-search-index.md). |
| **Rebuild icon usage** | Finds the icons your board uses, and remakes the files they're shown from |
| **Rebuild threads** | Corrects each thread's first post, last post and number of replies. Select **Rebuild position and post counters** only if posts are in the wrong order, or threads don't show members that they've posted in them. |
| **Rebuild forums** | Corrects each forum's last post and its numbers of threads and messages. It uses the threads' own counts, so run **Rebuild threads** first. |
| **Rebuild user caches** | Corrects each member's unread alerts and [direct messages](../../../using/direct-messages/index.md), [warning](../../../moderating/warnings/index.md) points, [user groups](../../../concepts/groups-and-permissions/user-groups.md), and the style of their username |
| **Rebuild user group promotions** | Checks every member against your [promotions](../../members/groups-and-permissions/promote-members-automatically.md), and changes their groups to match |
| **Rebuild trophies** | Gives every member the [trophies](../../../concepts/members/trophies.md) they've earned but don't have yet, and sends them an alert for each |
| **Rebuild message counts** | Counts each member's visible posts in forums that count messages. Replaces counts that were set by hand or imported. |
| **Rebuild reaction score** | Adds up the [reactions](../../../concepts/content/reactions.md) to each member's content. Replaces scores that were set by hand or imported. |
| **Rebuild reactions counted status** | Works out again which reactions count toward the score, for one content type. Reactions to deleted content don't count. |
| **Rebuild likes counted status** | The same, for older add-ons that still use likes. Without one, the section isn't there. |
| **Optimize attachments**, **Optimize avatars**, **Optimize profile banners** | Converts existing images to a smaller format. Replaces the original files. With image optimization off, they report success but convert nothing. See [Optimize uploaded images](../../forums-and-content/attachments/optimize-images.md). |
| **Rebuild attachment thumbnails** | Makes the small previews of [attached images](../../../concepts/system/attachments-and-file-storage.md) again |
| **Rebuild direct messages**, **Rebuild profile posts**, **Rebuild poll information** | Corrects numbers of replies, comments and votes, and the latest reply or comment |
| **Rebuild daily statistics** | Works out the figures behind the graphs again. Replaces stored figures. See [Rebuild daily statistics](./rebuild-daily-statistics.md). |
| **Clean up permissions** | Deletes stored [permission](../../../concepts/groups-and-permissions/permissions.md) results that no member needs any more |
| **Rebuild post embed metadata**, and the three like it | Reads messages again to note which quotes, attachments, link previews, images and embedded content each one contains. Use it if a developer or support asks you to. |
| **Rebuild sitemap** | Makes the list of pages for search engines now, without waiting for the schedule. See [Set up the XML sitemap](../../communication-and-seo/search-engines/set-up-the-xml-sitemap.md). |
| **Fetch Gravatars for users with no avatar** | Gives members without an avatar the picture they use on gravatar.com, if they have one. Unless you clear **Limit to users who have posted**, it skips members with no messages. **Enable Gravatar support** must be on: see [User options](../../../reference/options/user.md). |

[Media Gallery](../../../official-add-ons/media-gallery/running/rebuild-gallery-data.md), [Resource Manager](../../../official-add-ons/resource-manager/running/rebuild-resource-data.md) and other [add-ons](../../../concepts/board/add-ons.md) add their own tools at the bottom.

If [templates](../../../concepts/styles-and-languages/templates.md), [phrases](../../../concepts/styles-and-languages/phrases.md) or [options](../../../concepts/board/options.md) are missing, these tools don't help. [Rebuild the master data](./rebuild-master-data.md), or [rebuild the add-on](../add-ons/rebuild-an-add-on.md) they belong to.

## Check that it worked

Open the page that showed the wrong figure, and reload it.

## Undo the change

For most tools there's nothing to undo, because the content itself doesn't change. Data that a tool replaced exists only in your backup. A trophy that a tool gave can't be removed from one member: only deleting the trophy takes it away. To take back a promotion, [disable it for the member](../../members/groups-and-permissions/promote-or-demote-a-member.md).

## Related

- [Caching](../../../concepts/system/caching.md): which tool to use for what looks wrong
- [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md)
- [Run outstanding jobs](./run-outstanding-jobs.md)
