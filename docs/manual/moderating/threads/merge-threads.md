---
title: Merge threads
description: Combine two or more threads into one, with their posts in date order.
type: how-to
covers:
  - mod-action:XF:merge-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

Merging puts all the posts from two or more [threads](../../concepts/content/threads-and-posts.md) into one of them, in date order. [Moderators](../concepts/moderators.md) use it when members start several threads about the same thing. You need the **Manage (move, merge, etc.) any thread** and **Use inline moderation on threads / posts** [permissions](../../concepts/groups-and-permissions/permissions.md) in the [forum](../../concepts/forums/index.md) of every thread you're merging.

## Before you start

- XenForo can't separate merged threads. If you might need the threads as they were, ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups.
- If you want only some of the posts, [move those posts](../posts/move-posts.md) instead.
- Check whether any of the threads is [deleted or awaiting approval](../../concepts/content/content-states.md). Its posts become visible if you merge it into a visible thread.

You choose one thread as the destination. It keeps its title, [prefix](../../concepts/content/thread-prefixes.md), forum and web address, and any poll, solution or custom field answers of its own. The other threads affect it like this:

| From the other threads | What happens |
| --- | --- |
| Posts | They move to the destination. The oldest post of all becomes the first post, and its author becomes the thread starter. |
| [Tags](../../using/posting/tag-a-thread.md), views, watching members and [reply bans](./manage-reply-bans.md) | They're added to the destination's own. |
| A poll | It's deleted, with its votes. The exception is when the destination is an ordinary discussion in a forum that allows polls: it then gets one of the polls. |
| A question's chosen solution, and answers to custom thread fields | They're lost. |
| Votes on a suggestion | They're lost, unless the destination is a suggestion too. |

## Steps

1. In the forum's thread list, select the checkbox on each thread. A bar opens at the bottom of the page. To add a thread from another forum, go to that forum and select it there: your selection is kept. See [Use inline moderation](../basics/inline-moderation.md).

2. In the bar, choose **Merge threads...** and select **Go**. It's missing if you selected only one thread, or if one of them is a [redirect](../../concepts/forums/thread-types.md).

3. Choose the **Destination thread**.

4. Under **Redirection notice**, choose whether to [leave a redirect](./thread-redirects.md) in place of each of the other threads. Without one, links to those threads stop working.

5. To tell the members who started the other threads, select **Notify thread starter of this action.** You can [add a reason](../basics/notify-members.md).

   :::danger
   Merging can't be undone. The other threads stop existing, and their polls, votes, solutions and custom field answers can be lost.
   :::

6. Select **Merge**.

## Check that it worked

The destination thread opens, with the posts from all the threads in date order.

## Undo the change

There's no way to undo a merge. The nearest thing is to pick out the posts by hand and [move them to a new thread](../posts/move-posts.md). That doesn't bring back a poll, votes, a solution or field answers. An administrator can [restore a backup](../../installing/back-up-and-move/restore.md), but that also loses everything posted on the board since.

## Related

- [Merge posts](../posts/merge-posts.md): combine several posts into one
- [Move threads](./move-threads.md)
