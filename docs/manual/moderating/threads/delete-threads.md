---
title: Delete threads
description: Hide one or more threads from members, or delete them permanently.
type: how-to
covers:
  - mod-action:XF:delete-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

Deleting a [thread](../../concepts/content/threads-and-posts.md) removes it and all its replies from the board. [Moderators](../concepts/moderators.md) can hide a thread, so that it can be restored later, or delete it permanently. [Soft deletion and permanent deletion](../../concepts/content/soft-and-permanent-deletion.md) compares the two. Hiding is the safer choice for almost everything. You need the **Delete any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in the thread's [forum](../../concepts/forums/index.md).

## Before you start

- Before you delete anything permanently, consider whether you might need it as evidence. If so, hide it instead, or ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups.
- To delete permanently, you also need **Hard-delete any thread**.
- For several threads at once, you need **Use inline moderation on threads / posts**.
- If a thread is locked, you need **Lock / unlock threads** as well.
- To stop a discussion but keep it readable, [lock the thread](./lock-a-thread.md) instead.

## Steps

1. Open the delete form:

   - **For one thread:** open it, select **•••** above the posts, then select **Delete thread**.
   - **For several threads:** select the checkbox on each one in the forum's thread list. In the bar that opens at the bottom of the page, choose **Delete threads...** and select **Go**. See [Use inline moderation](../basics/inline-moderation.md).

2. Choose the **Deletion type**:

   - **Remove from public view** hides the thread. You can enter a reason, which only people who can view deleted threads see. To erase the thread later, open it and delete it again.
   - **Permanently delete** erases it. No reason is kept.

   If you can't delete permanently, you see only **Reason for deletion**, and the thread is hidden.

3. To tell the member who started the thread, select **Notify thread starter of this action.** You can [add a reason](../basics/notify-members.md) for them to read. The reason in step 2 isn't sent to them.

   :::danger
   **Permanently delete** erases the thread and every reply, attachment, reaction and poll in it, including other members' posts. This can't be undone.
   :::

4. Select **Delete**.

## Check that it worked

Members no longer see the thread in the forum's list. If you hid it and you have the **View deleted threads / posts** permission, you still see it there, faded and crossed out, with your name and the reason.

## Undo the change

[Undelete the thread](./undelete.md) to bring back one you hid. Its replies and poll come back with it, but any [redirects](./thread-redirects.md) to it don't. A permanently deleted thread can't be recovered from within XenForo. An administrator can [restore a backup](../../installing/back-up-and-move/restore.md), but that also loses everything posted on the board since.

## Related

- [Delete posts](../posts/delete-posts.md): remove some of the replies
- [Clean up a spammer](../members/clean-up-a-spammer.md): remove everything a spammer posted
- [Batch update threads](../../running/forums-and-content/threads/batch-update-threads.md): for administrators, to delete many threads at once
