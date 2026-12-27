---
title: Edit tags on members' media
description: Add, correct or remove the tags on media that other members added.
type: how-to
covers:
  - mod-action:XFMG:moderate-media-tags
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A [tag](../../../using/posting/tag-a-thread.md) is a keyword on a media item, such as "sunset". Selecting it lists everything on the board with the same tag. [Moderators](../../../moderating/concepts/moderators.md) change the tags on other members' media to correct a misspelling, remove an unwanted tag or add a useful one. You need the **Manage any tags** [permission](../../../concepts/groups-and-permissions/permissions.md) for the Media Gallery, which can differ between [categories](../concepts/categories.md).

These tags are keywords. To change who is marked as being in a picture, see [Manage image notes and member tags](./manage-image-notes.md).

## Before you start

- An administrator must have [turned on tagging](../../../running/forums-and-content/threads/turn-on-tagging.md).
- Note the tags before you change them. XenForo doesn't keep a list of the ones you remove.
- With only **Tag any media items** instead of **Manage any tags**, you can add tags, but remove only the ones you added.
- To add a tag that nobody has used yet, you also need **Create new content tag**.

## Steps

1. [Open the media item](../using/view-a-media-item.md).
2. Below its title, select the tag icon beside the list of tags. If the item has no tags, the list says **None**. The **Edit tags** window opens.
3. To remove a tag, select the cross on it. To add one, type it in **Tags**, followed by a comma, or select a suggestion.
4. Select **Save**.

Tags listed under **Uneditable tags** were added by someone else, and you don't have the permission to remove them.

XenForo refuses the change if it leaves the item with fewer tags than its category or personal album requires, or with more than the board allows. There's also a limit on how many tags one member can add to an item, unless you have **Bypass user content tag limit**. The message tells you the number.

The member isn't told about the change.

## Check that it worked

The list below the title shows the new tags.

## Undo the change

Open **Edit tags** again and put back the tags you noted.

## Related

- [Tag a media item](../posting/tag-media.md): how members tag their own media
- [Add, edit or delete tags](../../../running/forums-and-content/threads/manage-tags.md): for administrators, to rename or delete a tag everywhere it's used
- [Edit members' media and albums](./edit-members-media.md)
