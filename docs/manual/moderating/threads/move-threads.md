---
title: Move threads
description: Move one or more threads to another forum, and choose who's told about it.
type: how-to
covers:
  - mod-action:XF:move-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Move a [thread](../../concepts/content/threads-and-posts.md) when it was started in the wrong [forum](../../concepts/forums/index.md), or when you're reorganizing the board. [Moderators](../concepts/moderators.md) can move one thread, or several at once. Links to a moved thread keep working, because its address doesn't depend on the forum. You need the **Manage (move, merge, etc.) any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in the forum the thread is in now.

## Before you start

- A move can delete a poll, votes, a question's solution or custom field answers, as described below. If you might need any of that, ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups.
- For several threads at once, you also need **Use inline moderation on threads / posts**.
- You can move threads to any forum you can view, even one you don't moderate. You can't move them back from there without the same permission in that forum.
- Members who can't view the new forum lose sight of the thread, even if they started it.

A move can also change the thread:

- **Type:** if the new forum doesn't allow the thread's [type](../../concepts/forums/thread-types.md), the type changes. A poll, the votes on a question or suggestion, and the chosen solution are deleted.
- **Custom fields:** answers to [custom thread fields](../../running/forums-and-content/threads/add-a-custom-thread-field.md) that the new forum doesn't use are deleted.
- **Prefix:** a [prefix](../../concepts/content/thread-prefixes.md) that the new forum doesn't offer is removed.
- **Featured status:** a thread moved into a forum that [features new threads automatically](../../running/forums-and-content/nodes/feature-new-threads-automatically.md) is featured. One featured that way loses it when it moves to a forum that doesn't.

## Steps

### Move one thread

1. Open the thread, select **•••** above the posts, then select **Move thread**.

2. Choose the **Destination forum**. If the move would change the thread's type, a warning appears below it.

3. Check the prefix beside the **Title**. The thread will have the prefix shown there. You can change the title too.

4. Under **Redirection notice**, choose whether to [leave a redirect](./thread-redirects.md) in the old forum.

5. Clear **Notify members watching the destination forum** or **Notify thread starter of this action.** if you don't want to tell them. Both are selected at first. If you [notify the thread starter](../basics/notify-members.md), you can add a reason.

   :::danger
   If the thread's type changes, saving permanently deletes its poll, votes or solution. It also deletes answers to custom fields the new forum doesn't use.
   :::

6. Select **Save**.

### Move several threads

This form doesn't warn you when a thread's type would change, so check polls, questions and suggestions first.

1. In the forum's thread list, select the checkbox on each thread. A bar opens at the bottom of the page. See [Use inline moderation](../basics/inline-moderation.md).

2. In the bar, choose **Move threads...** and select **Go**.

3. Choose the **Destination forum**.

4. To give all the threads the same prefix, select **Apply prefix to selected threads** and choose it. Otherwise each thread keeps its own, if the new forum offers it.

5. Choose the redirect and notifications, as for one thread. Both notifications are off at first.

   :::danger
   This permanently deletes the poll, votes or solution of every thread whose type changes, and answers to custom fields the new forum doesn't use.
   :::

6. Select **Move**.

## Check that it worked

Open the destination forum. The threads are in its list, usually in order of their last reply, so an old thread may not be on the first page.

## Undo the change

Move the threads back the same way. This removes any redirect you left in the old forum. Choose the old prefix again if the move removed it. Moving a thread back doesn't restore a deleted poll, votes, solution or field answers, and doesn't always change its type back.

## Related

- [Move posts to another or a new thread](../posts/move-posts.md): move some of the posts, not the whole thread
- [Merge threads](./merge-threads.md)
- [Batch update threads](../../running/forums-and-content/threads/batch-update-threads.md): for administrators, to move many threads at once
