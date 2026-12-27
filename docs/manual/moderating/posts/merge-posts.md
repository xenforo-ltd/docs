---
title: Merge posts
description: Combine several posts into one and edit the resulting message.
type: how-to
covers:
  - mod-action:XF:merge-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Merging turns several [posts](../../concepts/content/threads-and-posts.md) into one, for example when a member posts four short replies in a row. You choose which post to keep and edit the combined text. You need to be a [moderator](../concepts/moderators.md) with two [permissions](../../concepts/groups-and-permissions/permissions.md) in that forum: **Use inline moderation on threads / posts** and **Manage (move, merge, etc.) any thread**.

## Before you start

- **If you might need the original posts later**, ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups, and merging can't be undone.
- **Merge posts by the same member.** The merged post shows only the author and date of the post you keep, so another member's words would appear under the wrong name.
- **If one of the posts is the first in its thread, plan to keep that one.** Otherwise the next post becomes the first, and its author is shown as the person who started the thread.
- **Merging every post of a thread into a post in another thread** permanently deletes the empty thread. To combine whole threads, [merge the threads](../threads/merge-threads.md) instead.

## Steps

1. In the thread, select the checkbox below each post you want to merge. A bar opens at the bottom of the window. Posts you selected in other threads are included, so check that the number in the bar is right.

2. In the bar, select **Merge posts...** in the **Choose action...** list, then select **Go**.

3. In **Merge into post**, choose the post to keep. Each one is listed by its author and date.

4. In **Preview**, edit the combined text. It holds the text of all the posts, one after another, as [BB code](../../concepts/content/bb-code.md) (formatting in square brackets, such as `[B]bold[/B]`). What you leave in this box becomes the merged post.

   The merged text can't be longer than your board's limit for one post, which is 10,000 characters on a new board.

5. To tell the authors of the other posts, select **Notify author of this action** and enter a reason if you want to. They get an [alert](../basics/notify-members.md).

   :::danger
   All the posts except the one you keep are permanently deleted. You can't split them apart again.
   :::

6. Select **Merge**.

## Check that it worked

The thread shows one post with the combined text, in the place of the post you kept. Attachments and [reactions](../../concepts/content/reactions.md) from the other posts are now on it. A member who reacted to several of the posts is counted once.

## Undo the change

You can't separate merged posts. If you removed too much text, open the post's [edit history](./edit-history.md), which needs the **Edit any post** permission. It keeps the original text of the post you kept, and the combined text before your changes. Your board may have edit history turned off, and it can delete old versions after a time.

## Related

- [Use inline moderation](../basics/inline-moderation.md): select several items and act on them together
- [Move posts to another or a new thread](./move-posts.md)
- [Edit another member's post](./edit-a-post.md)
- [A moderation option is missing](../basics/moderator-tool-missing.md)
