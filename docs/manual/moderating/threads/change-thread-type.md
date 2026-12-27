---
title: Change a thread's type
description: Turn a discussion into a question, poll or article, or back again, and what's deleted when you do.
type: how-to
covers:
  - mod-action:XF:change-thread-type
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [thread's type](../../concepts/forums/thread-types.md) decides what members can do in it, such as vote in a poll or mark a reply as the solution. You can change it when someone chose the wrong type, for example to turn a discussion into a question. It's a task for a [moderator](../concepts/moderators.md) with the **Manage (move, merge, etc.) any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum.

You can choose only from the types the forum allows. In practice that means a [discussion forum](../../concepts/forums/discussion-forums.md) where an administrator has allowed polls, articles or questions as well as discussions. The other forum types hold one type each, so to turn a thread into a suggestion, for example, you [move it](./move-threads.md) to a suggestion forum.

## Before you start

- If you might need a poll, its votes or a question's chosen solution again, ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups.
- If the thread is a poll or a question, decide whether you can lose what goes with it. The posts are always kept, but changing a poll deletes the poll and its votes, and changing a question deletes the votes on its answers and its choice of solution.
- To change several threads at once, you also need the **Use inline moderation on threads / posts** permission.

## Steps

### Change one thread

1. Open the thread.

2. Select the **•••** button above the posts, then select **Change thread type**. If it isn't there, the forum allows only one type or you don't have the permission.

3. Under **Thread type**, choose the new type, then select **Continue...**.

4. Fill in anything the new type needs. For a poll, enter the question and its possible responses.

   :::danger
   Changing the type of a poll or question permanently deletes its poll, votes or chosen solution. Changing it back doesn't restore them.
   :::

5. Select **Change type**.

### Change several threads

You can't turn several threads into polls, because each poll needs its own question.

1. In the forum's thread list, select the checkbox next to each thread. A bar opens at the bottom of the page. See [Use inline moderation](../basics/inline-moderation.md).

2. In the bar's menu, choose **Change thread type...**, then select **Go**.

3. Under **Thread type**, choose the new type.

   :::danger
   This permanently deletes the poll, votes or chosen solution of every selected poll or question whose type changes.
   :::

4. Select **Confirm**. If you selected threads in different forums, any thread whose forum doesn't allow the type stays as it was.

## Check that it worked

Open the forum's thread list. A poll, article or question has an icon for its type next to its title, and an ordinary discussion has none.

## Undo the change

Change the thread back to its old type. A deleted poll, votes or solution can't be recovered from within XenForo. An administrator can [restore a backup](../../installing/back-up-and-move/restore.md), but that also loses everything posted on the board since.

## Related

- [Mark a solution as a moderator](./mark-a-solution.md): after turning a thread into a question
- [Edit or delete a member's poll](./edit-a-members-poll.md): change a poll without changing the thread's type
- [Edit a forum](../../running/forums-and-content/nodes/edit-a-node.md): where administrators choose the allowed types
