---
title: Delete posts
description: Soft or hard delete one or more posts, with a reason and an optional alert.
type: how-to
covers:
  - mod-action:XF:delete-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Delete a [post](../../concepts/content/threads-and-posts.md) to take it out of a thread, for example because it breaks your board's rules. You can hide it so that it can be brought back (a soft deletion), or remove it for good (a hard or permanent deletion). You need to be a [moderator](../concepts/moderators.md) with the **Delete any post** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum. A thread's first post is the exception: deleting it deletes the whole thread, so it needs **Delete any thread** instead.

## Before you start

Before you delete anything permanently, consider whether you might need it as evidence. If so, remove it from public view instead, or ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups.

Some deletions need another permission as well:

| To delete | You also need |
| --- | --- |
| Several posts at once | **Use inline moderation on threads / posts** |
| A post permanently | **Hard-delete any post** |
| The first post of a thread | **Delete any thread** (in place of **Delete any post**), and **Hard-delete any thread** to do it permanently |
| A post in a locked thread | **Lock / unlock threads** |

Deleting the first post also deletes everyone's replies. To remove only what the first post says, [edit it](./edit-a-post.md) instead.

## Steps

1. Open the delete window:
   - **For one post**, select **Delete** below it. On a narrow screen, such as a phone, select **•••** below the post first.
   - **For several posts**, select the checkbox below each one. In the bar that opens at the bottom of the window, select **Delete posts...** in the **Choose action...** list, then select **Go**. Posts you selected in other threads are included, so check the number in the bar.

2. Under **Deletion type**, choose one:
   - **Remove from public view** hides the posts from members and guests. You can enter a reason, which is shown to people who can see deleted posts.
   - **Permanently delete** removes the posts, with their attachments and edit history. Use it only for content you mustn't keep, such as somebody's private details.

   If you see **Reason for deletion** instead, you can't delete the posts permanently, and they'll be removed from public view.

3. To tell the author, select **Notify author of this action** and enter a reason if you want to. The author gets an [alert](../basics/notify-members.md) with that reason, not the one from step 2.

   :::danger
   Posts you permanently delete can't be brought back. If one is the first post of a thread, the whole thread is lost with it.
   :::

4. Select **Delete**.

## Check that it worked

A post removed from public view shrinks to one line that says who deleted it, when and, if a reason was entered, why. You see that line only if you have the **View deleted threads / posts** permission. Members see nothing there. A permanently deleted post is gone for everyone.

If you deleted the first post, the forum opens instead of the thread.

## Undo the change

You can [undelete posts](../threads/undelete.md) that were removed from public view. If you removed a thread's first post, [undelete the thread](../threads/undelete.md) instead. Permanently deleted posts can't be restored from within XenForo.

## Related

- [Soft deletion and permanent deletion](../../concepts/content/soft-and-permanent-deletion.md): what each one keeps and removes
- [Use inline moderation](../basics/inline-moderation.md): select several items and act on them together
- [Delete threads](../threads/delete-threads.md)
- [Clean up a spammer](../members/clean-up-a-spammer.md): remove everything a spammer posted in one go
- [A moderation option is missing](../basics/moderator-tool-missing.md)
