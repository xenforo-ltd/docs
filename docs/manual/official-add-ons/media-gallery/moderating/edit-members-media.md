---
title: Edit members' media and albums
description: Change titles, descriptions, images and thumbnails of other members' items.
type: how-to
covers:
  - mod-action:XFMG:edit-media-albums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

As a [moderator](../../../moderating/concepts/moderators.md), you can correct the details of a member's media item or [album](../concepts/albums.md) in [XenForo Media Gallery](../index.md), such as a misleading title. You can also crop or rotate an image and replace a thumbnail, the small picture shown in lists. You need the **Edit any media items** or **Edit any album** [permission](../../../concepts/groups-and-permissions/permissions.md). Time limits on members editing their own items don't apply to you.

## Before you start

- Saving an edited image replaces the original, and XenForo keeps no copy of it. If you might need it, ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.
- XenForo doesn't keep the old titles and descriptions of media items and albums. Copy them first if you might need them.

## Steps

### Change the details

1. Open the media item or album. Select the **•••** button near **Watch**, then select **Edit media item** or **Edit album**.
2. Change the **Title** and **Description**. You may also see:
   - **Enter media URL**, for media embedded from another site: the address it comes from.
   - [Custom fields](../../../concepts/content/custom-fields.md), for a media item, if administrators have added any.
   - Privacy settings, for a personal album. See [Change the privacy of members' albums](./change-members-album-privacy.md).
3. To tell the owner, select **Notify author of this action.** and enter a reason if you want to. XenForo doesn't mark the item as edited, so they might not notice otherwise.
4. Select **Save**.

To change the tags on a media item, see [Edit tags on members' media](./edit-media-tags.md).

### Crop, rotate or flip an image

1. Open the image, select **•••**, then select **Edit image**.

2. Use the buttons below the image to make your changes. [Crop, rotate or flip an image](../posting/crop-rotate-or-flip-an-image.md) describes each one.

3. Select **Preview** to check the result.

   :::danger
   Saving replaces the member's image, and XenForo doesn't keep the original. If the page says "Originally posted in:", the image attached to that post changes too.
   :::

4. Select **Save**. The owner isn't told, so consider [sending them a message](../../../using/direct-messages/send-a-direct-message.md).

### Change a thumbnail

1. Open the media item, select **•••**, then select **Change thumbnail**.
2. Select **Use custom thumbnail** and choose an image file. For video and audio, it also becomes the picture shown before the media plays.
3. Select **Save**.

An album has no thumbnail form. XenForo makes its thumbnail from the media in it.

## Check that it worked

The page shows the new details or image. A new thumbnail appears in the gallery's lists.

## Undo the change

- **Title, description and other details:** edit them again, using the text you copied.
- **Image:** rotate or flip it back. A part you cropped off is gone, unless the member adds the image again.
- **Thumbnail:** open **Change thumbnail**, select **Use default thumbnail** and select **Save**. This deletes the custom one.

## Related

- [Edit members' gallery comments](./edit-gallery-comments.md)
- [Watermark members' media](./watermark-members-media.md)
- [View gallery moderator actions](./view-the-moderator-log.md): see who changed a title or description
- [Thumbnails and posters](../concepts/thumbnails-and-posters.md): where the pictures come from
