---
title: Manage image notes and member tags
description: Edit or delete the notes and member tags on images, and find tags that are waiting for approval.
type: how-to
covers:
  - mod-action:XFMG:moderate-image-notes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Members can mark an area of an image in the Media Gallery with a [note](../posting/add-a-note-to-an-image.md), which is a short text, or a [member tag](../posting/tag-a-member-in-an-image.md), which says who is in the picture. [Moderators](../../../moderating/concepts/moderators.md) can correct or delete the ones that are wrong, offensive or unwanted, with the image note permissions listed under [Before you start](#before-you-start).

When someone tags another member, the tag normally waits until that member approves it. Only the tagged member can approve or reject it. As a moderator, you can see it, change it or delete it.

## Before you start

You need these [permissions](../../../concepts/groups-and-permissions/permissions.md), which cover both notes and member tags:

| Permission | What you can do |
| --- | --- |
| **View image notes** | See notes and approved tags |
| **View any pending image note** | See tags that are waiting for approval |
| **Edit note on any image** | Change notes and tags |
| **Delete note from any image** | Delete notes and tags. You also need **Edit note on any image**, because the button is in the edit form |

## Steps

### Find a note or tag

1. Open the image's own page. In a list of media, select the title on the thumbnail. Selecting the picture itself normally opens the [lightbox](../using/view-a-media-item.md), which doesn't show notes.
2. Point to the image. Squares appear on the areas that have a note or tag. On a touch screen, they're always there.
3. Point to a square, or tap it. A small window shows the text or the tagged member, and the name of the person who added it.

Approved tags are also listed beside the comments, or below them on a narrower screen, under **Tagged in this image...**. A tag that has a square but isn't in that list is waiting for approval.

### Edit a note or tag

1. In the note's window, select **Edit**. If you're the tagged member and haven't answered yet, you see **Approve** and **Reject** instead.
2. To change the area, drag the square or its edges.
3. Change the text, up to 100 characters, or the member's name.
4. Select **Save**.

If you change the member, the tag waits for the new member's approval. With the **Add tag of others without approval** permission, it's approved at once. Either way, the new member gets an [alert](../../../using/notifications/read-your-alerts.md).

### Delete a note or tag

1. In the note's window, select **Edit**.

   :::danger
   The next step deletes the note or tag at once, without asking you to confirm. It can't be restored.
   :::

2. Select the trash icon (**Delete**), beside **Save**.

You don't need to clear up old requests. A rejected tag disappears at once, and one that nobody answers is deleted after seven days.

## Check that it worked

Reload the page and point to the image. The square shows your change, or it's gone.

## Undo the change

Edit the note again to change it back. To replace one you deleted, [add it again](../posting/add-a-note-to-an-image.md). It then has your name on it.

## Related

- [Edit tags on members' media](./edit-media-tags.md): for keywords
- [Handle reported gallery content](./warn-and-handle-reports.md)
- [Media Gallery comment and note permissions](../reference/permissions/comment-and-note.md)
