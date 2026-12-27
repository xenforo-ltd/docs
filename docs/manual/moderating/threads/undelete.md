---
title: Undelete threads and posts
description: Bring back threads and posts that were hidden with Remove from public view, one at a time or several at once.
type: how-to
covers:
  - mod-action:XF:undelete-threads-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

When a moderator deletes a [thread or post](../../concepts/content/threads-and-posts.md) with **Remove from public view**, or a member deletes their own, XenForo hides it but keeps it. This is called [soft deletion](../../concepts/content/soft-and-permanent-deletion.md). Undeleting makes the content visible again, for example when it was deleted by mistake. It's a task for [moderators](../concepts/moderators.md) with the **Undelete threads / posts** and **View deleted threads / posts** [permissions](../../concepts/groups-and-permissions/permissions.md) in the [forum](../../concepts/forums/index.md).

## Before you start

- To undelete several items at once, you also need the **Use inline moderation on threads / posts** permission.
- Content that was permanently deleted can't be undeleted.
- Read the content first. Undeleting always makes it visible, even if it was waiting for [approval](../approvals/index.md) when it was deleted.

## Steps

Deleting the first post of a thread deletes the whole thread. To bring that post back, undelete the thread.

### Undelete a thread

1. Open the forum and find the thread in its usual place in the list. A deleted thread is faded, with its title crossed out.
2. Open the thread.
3. Select **Undelete** above the posts, then select **Undelete** again to confirm.

The thread's replies and poll come back with it, but any [redirects](./thread-redirects.md) to it don't. Posts that were deleted separately stay deleted. Undelete those one by one, or together as described below.

### Undelete a post

1. Open the thread and find the post. A deleted post is reduced to a line that says who deleted it.
2. Select **Show...** to open the full post.
3. Select **Undelete** below the post. On a narrow screen, select **•••** first.
4. Select **Undelete** to confirm.

### Undelete several at once

1. Select the checkbox of each thread in the forum's list, or of each post in a thread. For a deleted post, select **Show...** first. The checkbox is below the post.
2. In the bar that opens, choose **Undelete threads** or **Undelete posts**, then select **Go**.

[Use inline moderation](../basics/inline-moderation.md) explains the bar and how to select items.

## Check that it worked

The thread's title is no longer crossed out in the list, or the post appears in full without the line that says who deleted it. XenForo doesn't tell the author that you brought it back.

## Undo the change

[Delete the thread](./delete-threads.md) or [delete the post](../posts/delete-posts.md) again.

## Related

- [Visible, moderated and deleted content](../../concepts/content/content-states.md)
- [Undo a spam cleaner action](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md): bring back everything the spam cleaner deleted
- [View a thread's moderator actions](./moderator-log.md): see who deleted or undeleted something
