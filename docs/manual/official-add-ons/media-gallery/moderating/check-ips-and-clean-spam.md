---
title: Clean up gallery spam
description: Check the IP address behind media, albums or comments, and remove everything a spammer added to the gallery.
type: how-to
covers:
  - mod-action:XFMG:gallery-ip-spam
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

When a spammer posts in the Media Gallery, [moderators](../../../moderating/concepts/moderators.md) can use the same two tools there as in threads. The IP address, which identifies the internet connection someone used, helps you tell whether two accounts belong to the same person. The [spam cleaner](../../../moderating/members/clean-up-a-spammer.md) bans the spammer and removes what they added, in one step.

You need the **View IP addresses** [permission](../../../concepts/groups-and-permissions/permissions.md) for the first and **Use the spam cleaner** for the second.

## Before you start

- Make sure the member is a spammer before you clean up. Look at their other posts and uploads, because the cleaner acts on all of them.
- The cleaner can delete content permanently. If you might need it as evidence, ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.

## Steps

### Check an IP address

1. Open the media item or [album](../concepts/albums.md), or find the comment.
2. Select **IP** in the row of links below the item's title and description, or below the comment. On a phone, open the **•••** menu in the same row if you don't see it.
3. Read the addresses. **Content IP** is the one the content was added from, and **User registration IP** is the one the member registered from. See [See the IP address used to post content](../../../moderating/members/content-ip-address.md) for what they can tell you.

There's no **IP** link if no address was recorded. This is always the case for media [copied from a post's attachments](../concepts/attachment-mirroring.md). Check the post instead.

### Clean up a spammer

1. Below the item's title and description, or below the comment, select **Spam**. On a phone, it may be in the **•••** menu in that row. It isn't there for administrators, moderators and [members with too much activity](../../../running/spam-and-safety/spam/index.md).

2. Check that the name in the window is the right member.

3. Under **Spam cleaner actions**, choose what to do. In the gallery, two of the actions remove content:

   | Action | What it removes from the gallery |
   | --- | --- |
   | **Delete spammer's threads** or **Move spammer's threads** | All their albums and media, including media in other members' albums. They're removed, not moved, whichever name it has. |
   | **Delete spammer's messages** | Their comments on media and albums |

   Both also act on the rest of the board. [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md) explains them and the other actions.

   :::danger
   If your administrator has set the cleaner to delete messages permanently, albums, media and comments can't be brought back. Media that other members added to the spammer's albums is deleted too. Ask an administrator if you don't know how **Spam cleaner message action** is set. Whatever the setting, **Ban spammer** permanently deletes the avatar and profile banner, and **Delete direct messages by spammer** the direct messages.
   :::

4. Select **Clean**.

The cleaner doesn't remove [notes and member tags](./manage-image-notes.md) that the spammer put on other members' images. Delete those yourself.

## Check that it worked

Open the gallery. The spammer's media and comments are gone or, if you can see deleted content, marked as deleted.

## Undo the change

If the member wasn't a spammer, ask an administrator to [undo the spam cleaner action](../../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md). This lifts the ban and brings back gallery content that was hidden, but not content that was permanently deleted.

## Related

- [Find accounts that share IP addresses](../../../moderating/members/shared-ip-addresses.md)
- [Configure the spam cleaner](../../../running/spam-and-safety/spam/configure-the-spam-cleaner.md): for administrators
- [Delete and restore media and albums](./delete-and-restore-media.md): remove single items
