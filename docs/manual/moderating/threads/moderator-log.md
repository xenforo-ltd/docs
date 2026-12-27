---
title: View a thread's moderator actions
description: See what moderators have done to a thread and its posts, who did it and when.
type: how-to
covers:
  - mod-action:XF:thread-moderator-log
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 19
---

XenForo keeps a list of what [moderators](../concepts/moderators.md) have done to each [thread](../../concepts/content/threads-and-posts.md) and the posts in it, such as moving the thread or deleting a post. Look at it to find out who changed something, or what has already been done before you step in. You need the **Manage (move, merge, etc.) any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in the [forum](../../concepts/forums/index.md).

## Steps

1. Open the thread, select **•••** above the posts, then select **Moderator actions**.
2. Read the list, which starts with the newest action. **Moderator** is who did it, **Action** is what they did, and **Date** is when. Some actions include more, such as the reason for a deletion or the thread's old title.
3. To open the thread or post that an action was about, select **View** in its row.
4. For older actions, select **Continue...** below the list. It appears when there are more than 20.

If there's nothing to show, you see "No moderator actions have been logged."

## What isn't in the list

- **Some changes that moderators make to their own content**: edits to their own posts, and to the titles of their own threads.
- **Actions by people who aren't moderators.** This includes members who edit or delete their own posts, and administrators who haven't also been made moderators.
- **Old actions**, if an administrator has [set a limit on how long they're kept](../../running/system/logs-and-maintenance/view-the-moderator-log.md). XenForo keeps them forever by default.

If the thread has been permanently deleted, you can't open this list. An administrator can still find the actions in the [moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md), which covers the whole board.

## Related

- [View and compare edit history](../posts/edit-history.md): see what an edit changed in a post
- [View the moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md)
