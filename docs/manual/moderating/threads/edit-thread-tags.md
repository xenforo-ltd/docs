---
title: Edit or remove tags on any thread
description: Correct, add or remove tags on threads that other members started.
type: how-to
covers:
  - mod-action:XF:moderate-thread-tags
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [tag](../../using/posting/tag-a-thread.md) is a keyword on a [thread](../../concepts/content/threads-and-posts.md). Selecting it lists everything with the same tag. [Moderators](../concepts/moderators.md) change the tags on other members' threads to correct a misspelling, remove an unwanted tag or add one that helps people find the thread. You need the **Manage any tags** [permission](../../concepts/groups-and-permissions/permissions.md) in the thread's [forum](../../concepts/forums/index.md).

## Before you start

- An administrator must have [turned on tagging](../../running/forums-and-content/threads/turn-on-tagging.md).
- With only **Tag any thread** instead of **Manage any tags**, you can add tags, and remove the ones you added yourself.
- To add a tag that nobody has used yet, you also need **Create new content tag**.
- If the thread is locked, you need **Lock / unlock threads** as well.

## Steps

1. Open the thread.
2. Under its title, select the tag icon beside the list of tags. If the thread has no tags, the list says **None**. The **Edit tags** window opens.
3. To remove a tag, select the cross on it. To add one, type it in **Tags**, followed by a comma, or select a suggestion.
4. Select **Save**.

Tags listed under **Uneditable tags** were added by someone else, and you don't have the permission to remove them.

XenForo refuses the change if the thread would have fewer tags than its forum requires, or more than the board allows. The limit on how many tags one member can add to a thread applies to you too, unless you have the **Bypass user content tag limit** permission. The message tells you the number.

## Check that it worked

The list under the thread's title shows the new tags.

## Undo the change

Open **Edit tags** again and put the old tags back. XenForo doesn't keep a list of the tags you removed.

## Related

- [Add, edit or delete tags](../../running/forums-and-content/threads/manage-tags.md): for administrators, to rename or delete a tag everywhere it's used
- [Merge tags](../../running/forums-and-content/threads/merge-tags.md): combine two spellings of the same tag
- [Edit a member's thread](./edit-a-thread.md)
