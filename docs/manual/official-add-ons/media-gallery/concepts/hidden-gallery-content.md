---
title: Hidden gallery content
description: What gallery moderators can see that others cannot.
type: explanation
covers:
  - concept:XFMG:view-hidden-gallery-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

Some content in the [XenForo Media Gallery](../index.md) is hidden from most people: items that were deleted, items waiting for approval, and albums that their owners keep private. [Moderators](../../../moderating/concepts/moderators.md) need to see it to do their work, and administrators decide who can, with [permissions](../../../concepts/groups-and-permissions/permissions.md).

## Deleted and unapproved content

Media items, albums and comments each have their own pair of permissions:

| Content | To see it when it's deleted | To see it when it's unapproved |
| --- | --- | --- |
| Media items | **View deleted media items** | **View unapproved media items** |
| Albums | **View deleted albums** | **View unapproved albums** |
| Comments | **View deleted comments** | **View unapproved comments** |

"Deleted" means [soft-deleted](../../../concepts/content/soft-and-permanent-deletion.md): hidden, but still stored. Nobody can see permanently deleted content, because it's gone.

"Unapproved" means [waiting for a moderator](../../../concepts/content/content-states.md). The member who added the content can see it while it waits, without any of these permissions. They can't see it once it's deleted.

An album's state covers what's in it. To open a media item in a deleted album, you need to be able to see deleted albums, even if the item itself wasn't deleted. In the same way, you can see a hidden comment only if you can also view the item or album it's on.

People with these permissions see hidden items in their usual place in the gallery. The thumbnail is faded, with a trash can on a deleted item and a shield on an unapproved one. A deleted item's page also says who deleted it, and the reason if they gave one.

## Private albums

The owner of a personal album, which is an album outside any category, chooses [who can view it](./album-privacy.md). **Bypass album privacy (view all albums and contents)** lets somebody see every personal album and the media in it, whatever its owner chose. The media also appears among everything else in their gallery lists.

It covers viewing only. It doesn't let them add to a private album, or view a category they don't have permission for. Members can reasonably expect a private album to be private, so give this permission to as few people as you can.

## Who has these permissions

Installing the add-on copies most of these permissions from the matching forum ones, so staff who can see deleted threads can usually see deleted media too. **Bypass album privacy (view all albums and contents)** goes to anyone who has **Bypass user privacy**.

**View unapproved albums** isn't given to anyone. Until you set it, only an album's owner can see the album while it waits for approval.

[Set these permissions](../running/set-up-gallery-permissions.md) for the whole gallery, under **Groups & permissions > Permissions**, not for a single [media category](./categories.md). The gallery's lists of media and albums check only the gallery-wide value. Someone with the permission in one category alone can open a hidden item from a link, but doesn't see it in the lists.

Being able to see hidden content doesn't let anyone change it. Restoring, approving and permanently deleting each have [permissions of their own](../reference/permissions/index.md).

## Related

- [Approve gallery content](../moderating/approve-gallery-content.md)
- [Delete and restore media and albums](../moderating/delete-and-restore-media.md)
- [Set up gallery permissions](../running/set-up-gallery-permissions.md)
- [About Media Gallery permissions](./permissions.md)
- [Moderators](../../../moderating/concepts/moderators.md)
