---
title: Batch update threads
description: "Find threads matching criteria and change them all at once: move, lock, stick, feature, approve, apply a prefix, change the thread type or delete."
type: how-to
covers:
  - acp-task:XF:batch-update-threads
  - acp-navigation:XF:batchUpdateThreads
  - route:XF:admin:threads
replaces:
  - /manual/forums/thread-batch-update
  - /manual/forums/threads/thread-batch-update
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A batch update makes the same change to many [threads](../../../concepts/content/threads-and-posts.md) at once, such as moving every thread with a certain prefix to another [forum](../../../concepts/forums/index.md), or locking threads with no recent posts. An administrator searches for the threads, then chooses what to do with them. For a few threads in one forum, [select them on the board](../../../moderating/basics/inline-moderation.md) instead.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
- You need the **Manage threads and posts** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

### Find the threads

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Thread content > Batch update threads**.

2. Fill in only the criteria you need. A thread must match all of them.

   - **Title** and **Created by** match part of a title or name, so "sam" also finds threads by "samantha".
   - **State** includes deleted threads and threads waiting for approval, unless you clear **Deleted** and **Moderated**.

3. Select **Search**. **Matched threads** shows how many threads you're about to change.

4. Select **View or filter matches** to check them. To leave some out, clear their boxes, then select **Batch update**.

   The list shows 500 threads a page, and **Batch update** takes only the ticked threads on the page you're on. Leave at least one ticked: with none, XenForo matches every thread on the board.

### Change the threads

1. Choose one or more changes:

   - **Move to forum** leaves no [redirect](../../../concepts/forums/thread-types.md) in the old forum. A [prefix](../../../concepts/content/thread-prefixes.md) that the new forum doesn't have is removed. Answers to custom thread fields that the new forum doesn't use are permanently deleted.
   - **Change thread type** skips threads in forums that don't allow the type.
   - **Set a prefix** replaces each thread's prefix. If a thread's forum doesn't have the prefix you choose, the thread ends up with none.
   - The remaining boxes stick, lock, approve, [feature](../../../using/finding-content/featured-content.md) or [soft-delete](../../../concepts/content/soft-and-permanent-deletion.md) the threads, or do the opposite. **Approve threads** also brings back any soft-deleted threads in the match.

   :::danger
   Changing a thread's type deletes its poll, votes or chosen solution. Moving a thread to a forum that doesn't allow its type has the same effect. This can't be undone. See [Thread types](../../../concepts/forums/thread-types.md).
   :::

2. Select **Update threads**, and keep the page open until you see "The batch update was completed successfully."

### Delete the threads permanently

1. Under **Delete threads**, tick the box that confirms the deletion, and check the number in it.

   :::danger
   This permanently deletes the threads, with every reply, attachment and reaction in them. It can't be undone. To hide them instead, use **Soft delete threads**.
   :::

2. Select **Delete**, and keep the page open until the same message appears.

## Check that it worked

Open a few of the threads on the board. If you permanently deleted every match, run the same search again. It should say "No items matched your filter."

## Undo the change

- **Stuck, locked, unapproved or featured threads:** find them again and choose the opposite change. The search can also match threads that were already that way before your update, so check the matches.
- **Soft-deleted threads:** run your search again with only **Deleted** ticked under **State**, then choose **Approve threads**. This also brings back matching threads that were deleted before your update, so check the matches first.
- **Moved threads, prefixes and types:** XenForo can't put them back as a group. If you're also a [moderator](../../../moderating/concepts/moderators.md), the [moderator log](../../system/logs-and-maintenance/view-the-moderator-log.md) records each thread's old forum, prefix and type.
- **Permanently deleted threads, polls and votes:** you can only [restore a backup](../../../installing/back-up-and-move/restore.md), which loses everything posted since.

## Related

- [Move threads](../../../moderating/threads/move-threads.md): move a few threads, with a redirect
- [Delete threads](../../../moderating/threads/delete-threads.md)
- [Batch update members](../../members/users/batch-update-members.md)
