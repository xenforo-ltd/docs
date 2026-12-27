---
title: Change a media item's thumbnail
description: Upload a custom thumbnail or go back to the default one.
type: how-to
covers:
  - feature:XFMG:change-thumbnail
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A thumbnail is the small picture that stands for a [media item](../concepts/media-types.md) (an image, video, audio file or item from another site) in the lists of the [Media Gallery](../index.md). XenForo makes one automatically where it can. You can upload your own instead, for example when a video's thumbnail shows a dull moment. You can do this for media you added, if your [user group](../../../concepts/groups-and-permissions/user-groups.md) has the **Edit own media items** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default.

## Before you start

- Have a GIF, JPEG or PNG image ready. It should be at least 300x300 pixels, unless an administrator has changed the size of thumbnails. The form says which size to use. XenForo cuts the edges off an image that isn't the same shape as the board's thumbnails, so keep the subject in the middle.
- Some boards limit how long you can edit your media. After that, **Change thumbnail** is no longer in the menu.

## Steps

1. Open the media item.
2. In the row of buttons with **Watch**, below the item's title and description, open the **•••** (**More options**) menu.
3. Select **Change thumbnail**. A window shows the default thumbnail and the custom one, if there is one.
4. Select **Use custom thumbnail**.
5. Under **Upload new custom thumbnail:**, choose your image.
6. Select **Save**.

For a video or audio file, this also changes the poster, the picture shown in the player before you press play.

If you see "The new thumbnail could not be processed. Please try another image.", check that you chose a file, or try a different one.

## Check that it worked

Go to the [album](../concepts/albums.md) or [category](../concepts/categories.md) that holds the item. Its new thumbnail is in the list.

## Undo the change

Open **Change thumbnail** again, select **Use default thumbnail**, then **Save**. XenForo deletes your custom thumbnail and makes the default one again. If it can't make one, such as for a video on a board that isn't set up to [take pictures from videos](../running/set-up-ffmpeg.md), the item shows an icon instead.

## Related

- [Thumbnails and posters](../concepts/thumbnails-and-posters.md): how XenForo makes the default ones
- [Crop, rotate or flip an image](./crop-rotate-or-flip-an-image.md): change the image itself
- [Edit or delete your media](./edit-or-delete-media.md)
