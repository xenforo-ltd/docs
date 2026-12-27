---
title: Lock or unlock a thread
description: Close a thread to replies, or reopen it, from the thread itself or for several threads at once.
type: how-to
covers:
  - mod-action:XF:lock-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Locking a [thread](../../concepts/content/threads-and-posts.md) closes it to replies but leaves it for everyone to read. Lock a thread when an argument needs to stop, or when a subject is finished. It's a task for a [moderator](../concepts/moderators.md) with the **Lock / unlock threads** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum.

While a thread is locked, members can't reply to it, edit or delete their posts in it, or vote in its poll. If it's a [suggestion](../../concepts/forums/suggestion-forums.md), they can't vote on it either. They can still react to posts. Anyone with the **Lock / unlock threads** permission can still reply, so you can post a closing message after you lock it.

To stop only one person, [ban them from replying to the thread](./reply-ban-a-member.md) instead.

## Before you start

- To lock or unlock several threads at once, you also need the **Use inline moderation on threads / posts** permission.

## Steps

### Lock one thread

1. Open the thread.
2. Select the **•••** button above the posts, then select **Lock thread**.

If you're already [editing the thread](./edit-a-thread.md), you can clear **Unlocked** under **Set thread status** instead.

### Lock several threads

1. In the forum's thread list, select the checkbox next to each thread. A bar opens at the bottom of the page. See [Use inline moderation](../basics/inline-moderation.md).
2. In the bar's menu, choose **Lock threads**, then select **Go**.

## Check that it worked

Reload the thread. "Not open for further replies." appears above and below the posts. In most forums' thread lists, the thread has a **Locked** icon, a padlock.

You'll still see the reply box yourself, because your permission lets you reply to locked threads.

## Undo the change

Open the thread and select **•••**, then **Unlock thread**. For several threads, select them in the list, choose **Unlock threads** in the bar's menu, then select **Go**.

## Related

- [Delete threads](./delete-threads.md): when nobody should read it either
- [View a thread's moderator actions](./moderator-log.md): see who locked a thread
- [Limit who can post in a forum](../../running/members/groups-and-permissions/let-only-some-groups-post.md): close a whole forum rather than each thread
