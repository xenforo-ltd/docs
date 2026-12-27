---
title: Edit another member's post
description: Change what another member wrote, and add or remove files, without leaving the thread or on a full page.
type: how-to
covers:
  - mod-action:XF:edit-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

As a [moderator](../concepts/moderators.md), you can change what another member wrote in a [post](../../concepts/content/threads-and-posts.md), for example to remove a phone number or fix a broken link. You need the **Edit any post** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum. Any time limit on members editing their own posts doesn't apply to you.

## Before you start

- To edit a post in a [locked thread](../threads/lock-a-thread.md), you also need the **Lock / unlock threads** permission.
- To add or remove attached files, you also need **Upload attachments to posts**.

## Steps

1. Find the post and select **Edit** below it. On a narrow screen, such as a phone, select **•••** below the post first. An editor opens in place of the post. To work on a full page instead, open the **Edit** link in a new browser tab.

2. Change the message. If it's the first post of a thread and you have the **Manage (move, merge, etc.) any thread** permission, you can also change the [title and other thread details](../threads/edit-a-thread.md) here.

3. To add a file, select **Attach files**. See [Attach files and images](../../using/editor/attach-files.md).

   :::danger
   Deleting an attached file removes it permanently at once, before you save. Selecting **Cancel** doesn't bring it back.
   :::

4. To remove a file, find it in the list of attachments and select **Delete** (the trash can icon).

5. To tell the member, select **Notify author of this action.** and enter a reason if you want to. They get an [alert](../basics/notify-members.md) that doesn't name you. This option isn't there for your own posts, or for posts that are deleted or awaiting approval.

6. To avoid leaving a note on the post, select **Edit silently**. See [Edit a post silently](./silent-edits.md).

7. Select **Save**.

## Check that it worked

The post shows the new text. By default, if you didn't edit silently and the post is at least 5 minutes old, it also shows **Last edited by a moderator:** and the time at the bottom.

If edit history is on, the old text is still there: moderators with **Edit any post** in that forum can [read it](./edit-history.md), and members can't.

If you're set up as a moderator, your edit is also recorded in the [moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md).

## Undo the change

[Revert the post to its earlier version](./revert-an-edit.md), or edit it again if edit history is off. Reverting restores the message only, not a thread title or deleted attachments.

## Related

- [View and compare edit history](./edit-history.md): see what was changed, and by whom
- [Delete posts](./delete-posts.md): when the whole post should go
- [Warn a member for content](../warnings/warn-for-content.md)
- [Edit or delete a member's poll](../threads/edit-a-members-poll.md)
