---
title: Move posts to another or a new thread
description: Split selected posts into a new thread or add them to an existing one.
type: how-to
covers:
  - mod-action:XF:move-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Move [posts](../../concepts/content/threads-and-posts.md) when part of a thread belongs somewhere else, for example when replies drift to a different subject. You can split them off into a new thread, or add them to a thread that already exists. You need to be a [moderator](../concepts/moderators.md) with two [permissions](../../concepts/groups-and-permissions/permissions.md) in the forum the posts are in: **Use inline moderation on threads / posts** and **Manage (move, merge, etc.) any thread**.

## Before you start

- **Choose where the posts will go.** It can be in any forum you can view, even one you don't moderate. To add them to an existing thread, copy that thread's address from your browser.
- **To move a whole thread**, [move the thread](../threads/move-threads.md) or [merge it into another](../threads/merge-threads.md) instead.
- **If you move a thread's first post**, the next post becomes the first, and its author is shown as the person who started the thread.

## Steps

1. In the thread, select the checkbox below each post you want to move. A bar opens at the bottom of the window. Posts you selected in other threads are included, so check that the number in the bar is right.

2. In the bar, select **Move posts...** in the **Choose action...** list, then select **Go**.

3. Choose where the posts go:
   - **New thread**: choose the **Destination forum** and enter the **New thread title**. They start as the forum and title of the current thread. If the forum has [prefixes](../../concepts/content/thread-prefixes.md), you can choose one beside the title.
   - **Existing thread**: paste the thread's address into **Thread URL**.

4. To tell the authors, make sure **Notify author of this action** is selected, and enter a reason if you want to. It's selected for you only when you move a single post. To move without telling them, clear it. Authors get an [alert](../basics/notify-members.md) even if they can't see the thread the post is now in.

   :::danger
   If you move every post out of a thread, XenForo permanently deletes the empty thread, along with any poll in it.
   :::

5. Select **Move**.

## Check that it worked

The thread you moved the posts to opens. The posts keep their authors, dates, attachments and reactions, and links to them still work.

Posts are shown in date order, so in an existing thread they can appear between its other posts. If a moved post is older than the thread's first post, it becomes the first post, and its author becomes the thread's starter.

A new thread is started in the name of the oldest post's author. Unless the forum is set to sort threads another way, it's listed by the date of its latest post, so it may not be at the top.

## Undo the change

Move the posts back in the same way, which needs the same two permissions in the forum they're now in: choose **Existing thread** and paste the address of the original thread. If the original thread was deleted because no posts were left in it, you can only move them to a new one.

If a post you moved was the solution in a [question thread](../../concepts/forums/question-forums.md), it's no longer marked as the solution. Moving it back doesn't restore that, so [mark it again](../threads/mark-a-solution.md).

## Related

- [Copy posts to another or a new thread](./copy-posts.md): leave the originals where they are
- [Use inline moderation](../basics/inline-moderation.md): select several items and act on them together
- [View a thread's moderator actions](../threads/moderator-log.md): see where posts were moved from or to
- [A moderation option is missing](../basics/moderator-tool-missing.md)
