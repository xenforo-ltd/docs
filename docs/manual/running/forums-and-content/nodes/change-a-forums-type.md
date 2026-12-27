---
title: Change a forum's type
description: Convert a forum to another type, such as from general discussion to question, and control what happens to its threads.
type: how-to
covers:
  - acp-task:XF:change-a-forums-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A [forum's type](../../../concepts/forums/forum-types.md) decides how it lists [threads](../../../concepts/content/threads-and-posts.md) and what kinds of thread members can post. You can change it after the forum is created, for example to turn a general discussion forum into a question forum for support. Existing threads that don't fit the new type are converted, which can delete polls and votes. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [make a backup from the admin control panel](../../../xenforo-cloud/backups/back-up-now.md) instead.
- Check what your threads would lose. Posts are always kept, but a converted poll loses the poll and its votes, a question loses its answer votes and solution, and a suggestion loses its votes. See [What a change of type deletes](../../../concepts/forums/thread-types.md#what-a-change-of-type-deletes).

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the forum.

2. Select **Change type** at the top of the page.

3. In **New forum type**, choose the type, then select **Continue...**.

4. Choose the settings for the new type. If you're changing to **General discussion**, select every kind of thread you want to keep in **Allowed thread types**. For example, select **Questions** to keep existing questions, with their votes and solutions. Threads of a [type](../../../concepts/forums/thread-types.md) you don't select become ordinary discussions.

   :::danger
   Converting threads permanently deletes the polls, votes and solutions that belong to their old type. Changing the forum back doesn't restore them.
   :::

5. Select **Change type**. If there are many threads to convert, XenForo shows its progress. Keep the page open until it finishes.

If the forum was sorted by **Votes** and the new type doesn't have votes, its [default sort order](./set-a-forums-default-sort-order.md) changes to **Last message**.

## Check that it worked

In **Forums > Nodes**, the new type is shown in parentheses after the forum's title, such as "Forum (Question)". A general discussion forum shows only "Forum". On the board, open the forum: the button that starts a thread matches the type, such as **Post question**.

## Undo the change

Follow the same steps and choose the old type. This changes the forum back, but deleted polls, votes and solutions can only be recovered by [restoring a backup](../../../installing/back-up-and-move/restore.md).

## Related

- [Forum types](../../../concepts/forums/forum-types.md): help with choosing one
- [Convert reactions to votes](./convert-reactions-to-votes.md): after changing a forum to a suggestion forum
- [Change a thread's type](../../../moderating/threads/change-thread-type.md): for one thread
