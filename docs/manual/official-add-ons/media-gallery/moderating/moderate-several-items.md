---
title: Moderate several gallery items at once
description: Select several media items, albums or comments and approve, move, delete or change them in one action.
type: how-to
covers:
  - mod-action:XFMG:media-inline-moderation
  - mod-action:XFMG:album-inline-moderation
  - mod-action:XFMG:comment-inline-moderation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

When several things in [XenForo Media Gallery](../index.md) need the same treatment, such as ten images in the wrong category, you can select them all and act once. This is [inline moderation](../../../moderating/basics/inline-moderation.md), the same system of checkboxes that [moderators](../../../moderating/concepts/moderators.md) use for threads and posts. It works on media items, [albums](../concepts/albums.md) and comments, one type at a time. You need permission to use inline moderation on that type, and permission for the action itself.

## Before you start

- Before you delete anything permanently, consider whether you might need it as evidence. If so, hide it instead, or ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.
- You need **Use inline moderation on media items**, **Use inline moderation on albums** or **Use inline moderation on comments** (a [permission](../../../concepts/groups-and-permissions/permissions.md) for each type), which gives you the checkboxes.
- You also need the permission for the action itself, such as **Move any media items** or **Delete any comment**.

## Steps

1. Select the checkbox on each item:

   - **Media items and albums:** in a list, it's in the top left corner of the thumbnail. With a mouse, point to the thumbnail to see it. On the item's own page, it's **Select for moderation** in the **•••** menu.
   - **Comments:** below the comment, near **Report**. For a deleted comment, select **Show...** first.

2. A bar opens at the bottom of the page and shows how many items you've selected. **Select all** adds everything of that type on the page. Your selection is kept when you go to other pages, so check the number before you act.

3. In the bar, open **Choose action...** and choose one of the actions below, then select **Go**. An action whose name ends in "..." opens a form. The others happen at once.

   :::danger
   If you choose **Permanently delete** in a delete form, every selected item is erased for good. For an album, that includes all the media in it.
   :::

4. If a form opened, fill it in and confirm.

The list offers only the actions you can use on every selected item, so one item can make an action disappear.

## What you can do

The actions depend on what you've selected.

### Actions for media items

| Action | What it does |
| --- | --- |
| **Move media items...** | [Moves them](./move-media-and-albums.md) to another category or album |
| **Delete media items...**, **Undelete media items** | [Deletes or restores them](./delete-and-restore-media.md) |
| **Watermark media items...**, **Unwatermark media items...** | [Adds or removes the watermark](./watermark-members-media.md) |
| **Approve media items**, **Unapprove media items** | [Shows held items, or holds visible ones](./approve-gallery-content.md) |
| **Feature media items**, **Unfeature media items** | [Adds them to featured content, or takes them out](./feature-media.md) |

### Actions for albums

| Action | What it does |
| --- | --- |
| **Delete albums...**, **Undelete albums** | [Deletes or restores them](./delete-and-restore-media.md), with the media in them |
| **Approve albums**, **Unapprove albums** | [Shows held albums, or holds visible ones](./approve-gallery-content.md) |
| **Change privacy...** | [Sets who can view or add to them](./change-members-album-privacy.md). Personal albums only |
| **Move albums...** | [Moves them](./move-media-and-albums.md) to another category |

Moving albums or changing their privacy can change who sees them, and changing privacy can remove the names under **Specific members**. Read the linked page before you use either action.

### Actions for comments

| Action | What it does |
| --- | --- |
| **Delete comments...** | Hides them from members, or erases them if you choose **Permanently delete**, which needs the **Hard delete any comment** permission |
| **Undelete comments** | Makes hidden comments visible again. This is the only way to restore one, even if it's a single comment |
| **Approve comments**, **Unapprove comments** | [Shows held comments, or holds visible ones](./approve-gallery-content.md) |

To delete a single comment, you can also select **Delete** below it.

## Check that it worked

The change shows on the items, and nothing is selected any more. If you can view deleted comments, a hidden one is reduced to a line that says who deleted it.

## Undo the change

Select the same items and choose the opposite action, such as **Undelete comments**. Items you moved have to be moved back. Anything deleted permanently can't be restored from within XenForo.

## Related

- [Notify members about moderation actions](../../../moderating/basics/notify-members.md): the **Notify author of this action.** option in the forms
- [Edit members' gallery comments](./edit-gallery-comments.md)
- [Batch update media and albums](../running/batch-update-media.md): for administrators, change items across the whole gallery
