---
title: Copy posts to another or a new thread
description: Duplicate selected posts into a new or existing thread, leaving the originals.
type: how-to
covers:
  - mod-action:XF:copy-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Copy [posts](../../concepts/content/threads-and-posts.md) when they're useful in two places, for example to start a guide from a good answer without taking it out of the original thread. The copies can go in a new thread or in one that already exists. You need to be a [moderator](../concepts/moderators.md) with two [permissions](../../concepts/groups-and-permissions/permissions.md) in the forum the posts are in: **Use inline moderation on threads / posts** and **Manage (move, merge, etc.) any thread**.

## Before you start

- **Choose where the copies will go.** It can be in any forum you can view, even one you don't moderate. To add them to an existing thread, copy that thread's address from your browser.
- **Check that you can delete there.** To remove copies you made by mistake, you need **Delete any post** in the destination forum, or **Delete any thread** if you copied them into a new thread.

## Steps

1. In the thread, select the checkbox below each post you want to copy. A bar opens at the bottom of the window. Posts you selected in other threads are included, so check that the number in the bar is right.
2. In the bar, select **Copy posts...** in the **Choose action...** list, then select **Go**.
3. Choose where the copies go:
   - **New thread**: choose the **Destination forum** and enter the **New thread title**. They start as the forum and title of the current thread. If the forum has [prefixes](../../concepts/content/thread-prefixes.md), you can choose one beside the title.
   - **Existing thread**: paste the thread's address into **Thread URL**.
4. To tell the authors, make sure **Notify author of this action** is selected, and enter a reason if you want to. It's selected for you only when you copy a single post. To copy without telling them, clear it. Authors get an [alert](../basics/notify-members.md).
5. Select **Copy**.

## Check that it worked

The thread with the copies opens. Each copy has the original's author, date, text and attachments, but not its [reactions](../../concepts/content/reactions.md), votes, warning or edit history. The original posts are unchanged. From now on the two are separate, so editing one doesn't change the other.

Posts are shown in date order, so in an existing thread the copies can appear between its other posts. If a copy is older than the thread's first post, it becomes the first post, and its author becomes the thread's starter.

A new thread is started in the name of the oldest post's author. Unless the forum is set to sort threads another way, it's listed by the date of its latest post, so it may not be at the top.

## Undo the change

If you copied into an existing thread, [delete the copies](./delete-posts.md). If you copied into a new thread, [delete the thread](../threads/delete-threads.md). The originals aren't affected.

If a copy became the first post of an existing thread, don't delete it there, because that deletes the whole thread. [Move the copy](./move-posts.md) to a new thread first, which needs the same two permissions in that forum, then delete the new thread.

## Related

- [Move posts to another or a new thread](./move-posts.md): take the posts out of the original thread
- [Use inline moderation](../basics/inline-moderation.md): select several items and act on them together
- [View a thread's moderator actions](../threads/moderator-log.md): see where posts were copied from or to
- [A moderation option is missing](../basics/moderator-tool-missing.md)
