---
title: Change the prefix on several threads
description: Put the same prefix on a group of threads, or remove their prefixes, from a forum's thread list.
type: how-to
covers:
  - mod-action:XF:apply-thread-prefix
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [prefix](../../concepts/content/thread-prefixes.md) is a short label before a [thread's](../../concepts/content/threads-and-posts.md) title, such as "Sold". You can set the same one on a group of threads in one go, for example to mark last month's sales as "Sold". It's a task for a [moderator](../concepts/moderators.md) with two [permissions](../../concepts/groups-and-permissions/permissions.md) in that forum: **Use inline moderation on threads / posts** and **Manage (move, merge, etc.) any thread**.

For one thread, [edit the thread](./edit-a-thread.md) instead.

## Steps

1. In the forum's thread list, select the checkbox next to each thread. A bar opens at the bottom of the page. See [Use inline moderation](../basics/inline-moderation.md).

2. In the bar's menu, choose **Apply prefix...**, then select **Go**.

3. In **Prefix**, choose the prefix. It replaces any prefix the threads already have. To remove their prefixes, choose **(No prefix)**.

   If you selected threads in different forums, a thread changes only if its own forum offers the prefix. The others stay as they were.

   In a [suggestion forum](../../concepts/forums/suggestion-forums.md), a prefix can mean that a suggestion has been implemented or closed. Applying one of those also ends voting on the suggestion, and changing it to any other prefix, or none, lifts that block.

4. Select **Confirm**.

The menu lists only prefixes that the threads' forums offer and that you're allowed to use. If there are none, you see "No thread prefixes are available for the specified forums." An administrator can [make a prefix available in a forum](../../running/forums-and-content/threads/make-prefixes-available-in-forums.md).

## Check that it worked

The prefix appears before each title in the thread list. Select a prefix to filter the forum's thread list to that prefix.

## Undo the change

If the threads all had the same prefix before, or none, follow the steps again and choose that. Otherwise, set each one back by [editing the thread](./edit-a-thread.md). The [thread's moderator actions](./moderator-log.md) record the prefix it had.

## Related

- [Use thread prefixes](../../using/forums/thread-prefixes.md): how members choose and filter by them
- [Create a thread prefix](../../running/forums-and-content/threads/create-a-thread-prefix.md)
- [Batch update threads](../../running/forums-and-content/threads/batch-update-threads.md): how administrators set a prefix on many threads
