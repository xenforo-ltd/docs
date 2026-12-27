---
title: Delete and restore media and albums
description: Delete members' media items and albums, and restore ones that were hidden rather than erased.
type: how-to
covers:
  - mod-action:XFMG:delete-media
  - mod-action:XFMG:delete-albums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

As a [moderator](../../../moderating/concepts/moderators.md), you can remove a member's media item or [album](../concepts/albums.md) from [XenForo Media Gallery](../index.md). You can hide it, so that it can be restored, or erase it permanently. [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md) compares the two. Hiding is the safer choice for almost everything. You need permission to delete that type of content.

## Before you start

- Before you delete anything permanently, consider whether you might need it as evidence. If so, hide it instead, or ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.

- You need these [permissions](../../../concepts/groups-and-permissions/permissions.md):

  | To | For media items | For albums |
  | --- | --- | --- |
  | Hide | **Delete any media items** | **Delete any album** |
  | Erase permanently, as well as the permission to hide | **Hard delete any media items** | **Hard delete any album** |
  | Restore | **Undelete media items** and **View deleted media items** | **Undelete albums** and **View deleted albums** |

- An album can hold media from several members. Deleting the album removes all of it.

- Administrators can also delete files at **Content > Attachments** in the admin control panel. Deleting a gallery file there erases its media item permanently, so don't use it to hide something.

## Steps

### Delete a media item or album

1. Open its page, select the **•••** button near **Watch**, then select **Delete media item** or **Delete album**. To delete several at once, [select them with the checkboxes](./moderate-several-items.md) instead.

2. Choose the **Deletion type**:

   - **Remove from public view** hides it. You can enter a reason, which only people who can view deleted items see.
   - **Permanently delete** erases it.

   If you can't delete permanently, you see only **Reason for deletion**, and the item is hidden.

3. To tell the owner, select **Notify author of this action.** and enter a reason for them to read. See [Notify members about moderation actions](../../../moderating/basics/notify-members.md).

   :::danger
   **Permanently delete** erases a media item with its comments and ratings. For an album, it also erases every media item in it, whoever added it. This can't be undone.
   :::

4. Select **Delete**.

### Restore a media item or album

1. Find the item where it was, in its category or album, or in the list of albums. If you're allowed to view deleted items, it's still there, with **Deleted** in the details on its thumbnail.
2. Select its title to open it. A notice says who deleted it, when and why.
3. Select **Undelete**, near **Watch**, then select **Undelete** again to confirm.

Restoring always makes the item visible, even if it was waiting for [approval](./approve-gallery-content.md) when it was deleted, so look at it first.

An album comes back with its media. Media items that were deleted separately stay deleted. If a media item says "Media item is contained within a deleted album.", restore the album.

## Check that it worked

Members no longer see a deleted item, and neither does its owner. A restored one is back in the gallery, without the notice.

## Undo the change

Restore something you hid, or delete something you restored. A permanently deleted item can't be recovered from within XenForo. An administrator can [restore a backup](../../../installing/back-up-and-move/restore.md), but that also loses everything added to the board since.

## Related

- [Moderate several gallery items at once](./moderate-several-items.md): includes deleting and restoring comments
- [Hidden gallery content](../concepts/hidden-gallery-content.md): who can see deleted items
- [Clean up gallery spam](./check-ips-and-clean-spam.md): remove everything a spammer added
- [View gallery moderator actions](./view-the-moderator-log.md): see who deleted or restored something
