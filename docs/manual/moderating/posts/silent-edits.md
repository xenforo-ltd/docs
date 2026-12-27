---
title: Edit a post silently
description: Change a post without adding a "Last edited" note, or remove a note that's already there.
type: how-to
covers:
  - mod-action:XF:silent-edits
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

When someone edits a [post](../../concepts/content/threads-and-posts.md), XenForo can add a note at the bottom: **Last edited:** with the time, or **Last edited by a moderator:** if it wasn't the author. A silent edit doesn't add the note, which suits small corrections such as a typo or a broken link. You can also remove a note that's already there. This is for [moderators](../concepts/moderators.md) with the **Edit any post** [permission](../../concepts/groups-and-permissions/permissions.md), and it works on your own posts too.

Only the note is left out. The edit still appears in the post's [edit history](./edit-history.md), if that's on, and, when a moderator edits someone else's post, in the [moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md).

## Before you start

To edit a post in a [locked thread](../threads/lock-a-thread.md), you also need the **Lock / unlock threads** permission.

## Steps

1. Select **Edit** below the post. On a narrow screen, such as a phone, select **•••** below the post first.
2. Make your changes. To remove a note without changing the post, leave the text as it is.
3. Select **Edit silently**.
4. To remove a note left by an earlier edit, also select **Clear last edit information**. Otherwise, that note stays as it was, with its original time.
5. Leave **Notify author of this action.** unselected, unless you want to [tell the author](../basics/notify-members.md). A silent edit doesn't stop that alert.
6. Select **Save**.

## Check that it worked

The post shows your changes with no new note at the bottom. If you cleared the edit information, there's no note at all.

## Undo the change

If edit history is on, you can [revert the text](./revert-an-edit.md), but you can't bring back a note you cleared. The next edit that isn't silent adds one with its own time.

## Related

- [Edit another member's post](./edit-a-post.md): the other things you can change
- [Edit members' gallery comments](../../official-add-ons/media-gallery/moderating/edit-gallery-comments.md): these can be edited silently too
- [Logging options](../../reference/options/logging.md): turn the notes off for every edit, or change how old a post must be before an edit adds one (5 minutes by default)
