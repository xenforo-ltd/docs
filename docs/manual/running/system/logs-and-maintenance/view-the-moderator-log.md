---
title: View the moderator log
description: See what moderators have done to threads, posts and members, and filter the list by moderator.
type: how-to
covers:
  - acp-task:XF:view-the-moderator-log
  - acp-navigation:XF:moderatorLog
  - route:XF:admin:logs/moderator
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The moderator log records what your [moderators](../../../moderating/concepts/moderators.md) do on the board: moving a [thread](../../../concepts/content/threads-and-posts.md), editing or deleting someone's post, giving a [warning](../../../moderating/warnings/index.md) and so on. Look here when a member asks why their post was removed, or to review a moderator's work. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

To see what was done to a single thread, a moderator can [open that thread's own list](../../../moderating/threads/moderator-log.md) without using the admin control panel.

## Steps

1. In the admin control panel, go to **Logs > Users > Moderator log**. The newest entries come first.
2. To see one moderator's entries, choose their name in **Filter by user**, then select **Filter**. The list has only people with entries in the log.
3. Find the entry. **Action** says what was done, with the title of the thread or other content below it. **User** is the moderator.
4. Select the **Action** to open the entry. **Content** links to the thread, post or member, and names the author. The link doesn't work if the content has been permanently deleted.

To find entries about one member or thread, [search the logs](./search-the-logs.md) for the username or title.

## What isn't recorded

- **Administrators who aren't moderators.** The log covers only people [set up as moderators](../../members/staff/index.md). An administrator who isn't one can edit and delete posts without appearing here.
- **A moderator's edits to their own posts.**
- **Bans.** The [user change log](./view-the-user-change-log.md) records these, as a change to **Banned**.

## Change how long entries are kept

XenForo keeps entries forever by default. You can have old ones deleted automatically instead. This needs the **Manage options** permission.

:::danger
Once you set a length, XenForo permanently deletes every older entry at its next daily clean-up. They can't be brought back.
:::

Go to **Setup > Options > Logging options**, set **Moderator log length** to a number of days, then select **Save**. The option appears only when you [show advanced options](../admin-control-panel/show-advanced-options.md). To stop XenForo deleting entries, set it back to `0`.

## Related

- [View the admin log](./view-the-admin-log.md): what administrators did in the admin control panel
- [Edit or remove a moderator](../../members/staff/edit-or-remove-a-moderator.md)
- [Logs](../../../concepts/system/logs.md): the other logs, and how long each is kept
