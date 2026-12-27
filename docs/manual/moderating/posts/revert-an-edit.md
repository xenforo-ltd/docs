---
title: Revert content to an earlier version
description: Put back the text a post had before an edit, using the post's edit history.
type: how-to
covers:
  - mod-action:XF:revert-edit
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

If an edit removed or spoiled what a [post](../../concepts/content/threads-and-posts.md) said, a [moderator](../concepts/moderators.md) can put back an earlier version from its [edit history](./edit-history.md), the earlier text that XenForo saves with each edit. You need the **Edit any post** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum.

Reverting restores the message only. It doesn't bring back a thread title or deleted attachments.

## Before you start

- The version you want must still be in the history. By default, XenForo keeps versions for 60 days.
- If the [thread is locked](../threads/lock-a-thread.md), you also need the **Lock / unlock threads** permission. Without it, **Revert** changes nothing.

## Steps

1. Find the post and select **History** below it. On a narrow screen, such as a phone, select **•••** below the post first.
2. Find the edit you want to undo, by its date and member, and select **View** in its row. You see the text as it was before that edit.
3. Check that it's the version you want. Reverting also undoes every edit made after it.
4. Select the checkbox next to **Revert**, then select **Revert**.

## Check that it worked

XenForo takes you to the post, which shows the earlier text.

The **Last edited** note at the bottom usually disappears. If the text you restored came from the author's own edit, the note shows the time of that edit. XenForo doesn't alert the author, so tell them yourself if they should know.

## Undo the change

The text you replaced is saved in the history. Select **History** again, select **View** in the top dated row, then revert to that version.

## Related

- [Revert a member's message edits](../../running/members/users/revert-a-members-message-edits.md): for administrators, when one member changed many posts
- [Edit another member's post](./edit-a-post.md): to change part of a post instead
- [Undelete threads and posts](../threads/undelete.md): when the post was deleted, not edited
