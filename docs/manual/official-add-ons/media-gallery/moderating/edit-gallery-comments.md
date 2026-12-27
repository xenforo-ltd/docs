---
title: Edit members' gallery comments
description: Edit another member's comment and view its edit history.
type: how-to
covers:
  - mod-action:XFMG:edit-gallery-comments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

As a [moderator](../../../moderating/concepts/moderators.md), you can change a comment that another member left on a media item or [album](../concepts/albums.md) in [XenForo Media Gallery](../index.md), for example to remove a phone number. You can also read what a comment said before it was edited. You need the **Edit any comment** [permission](../../../concepts/groups-and-permissions/permissions.md) for both. Any time limit on members editing their own comments doesn't apply to you.

## Steps

### Edit a comment

1. Open the media item or album and find the comment.
2. Select **Edit** below it. An editor opens in place of the comment.
3. Change the text.
4. By default, XenForo adds a **Last edited by a moderator:** note to a comment that's at least 5 minutes old. To leave no note, select **Edit silently**. To remove one that's already there, also select **Clear last edit information**.
5. To tell the member, select **Notify author of this action.** and enter a reason if you want to. The [alert](../../../moderating/basics/notify-members.md) doesn't name you.
6. Select **Save**.

If the member rated the item with their comment, the rating doesn't change.

### View a comment's edit history

1. Select **History** below the comment. The link is there only if the comment has been edited and [edit history](../../../moderating/posts/edit-history.md) is turned on, as it is by default.
2. In the list that opens, select **View** beside an edit to read the text as it was before that edit.

A silent edit is in the history too, so text you removed can still be read there. [View and compare edit history](../../../moderating/posts/edit-history.md) explains how to compare two versions, and how long they're kept.

## Check that it worked

The comment shows the new text, and **History** has a row for your edit.

## Undo the change

[Revert the comment](../../../moderating/posts/revert-an-edit.md) to an earlier version from its history, as you would a post. If edit history is off, edit the comment again.

## Related

- [Moderate several gallery items at once](./moderate-several-items.md): delete, restore or approve comments
- [Handle reported gallery content](./warn-and-handle-reports.md): warn the member who wrote a comment
- [Comment on media and albums](../using/comment-on-media.md): how members comment and edit their own
