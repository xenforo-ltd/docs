---
title: Crop, rotate or flip an image
description: Use the built-in image editor on an uploaded image.
type: how-to
covers:
  - feature:XFMG:edit-image
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

You can crop, rotate or flip an image in the [Media Gallery](../index.md) without uploading it again, for example to straighten a photo or cut out the background. You can do this for images you uploaded, if your [user group](../../../concepts/groups-and-permissions/user-groups.md) has the **Edit own media items** [permission](../../../concepts/groups-and-permissions/permissions.md), which registered members have by default. It doesn't work on videos, audio or [items from other sites](./embed-media-from-another-site.md).

## Before you start

- Keep your own copy of the image. Saving replaces the one in the gallery.
- Some boards limit how long you can edit your media. After that, **Edit image** is no longer in the menu.
- An animated GIF can lose its animation when you save it, depending on how the board processes images.

## Steps

1. Open the image.

2. In the row of buttons with **Watch**, below the image's title and description, open the **•••** (**More options**) menu and select **Edit image**.

3. Use the buttons under the image. Most are icons: point at one to see its name.

   | To | Do this |
   | --- | --- |
   | Rotate | Select **Rotate left** or **Rotate right**. Each turns the image 10 degrees, so select it nine times for a quarter turn. |
   | Flip | Select **Flip horizontally** or **Flip vertically**. |
   | Crop | Drag across the part you want to keep, then drag the edges of the box to adjust it. |
   | Remove the crop box | Select **Cancel**. Rotations and flips stay. |
   | See more detail | Select **Zoom in** or **Zoom out**. This changes only your view. To drag the image around, select **Move**. To go back to cropping, select the crop icon beside it (**Canvas drag mode: Crop**). |

4. Select **Preview** to see the result. Close the preview to carry on editing.

   :::danger
   Saving permanently replaces the image for everyone. XenForo doesn't keep the old version. If the image's page says "Originally posted in", it was [copied from a forum post](../concepts/attachment-mirroring.md), and the image in that post changes too.
   :::

5. Select **Save**, in the editor or the preview.

If you see "Crop data provided indicates there are no valid manipulations to apply.", you haven't changed anything yet.

## Check that it worked

You're back on the image's page, which shows the edited image. Three things to look at:

- **Thumbnail:** the default one is made again from the edited image. A [custom thumbnail](./change-a-thumbnail.md) stays as it was.
- **Watermark:** if the image had one, XenForo puts it back on the edited image, unless watermarking has since been turned off.
- **Notes and member tags:** these don't move with the image, so [the areas they mark](./add-a-note-to-an-image.md) may now be in the wrong place.

## Undo the change

You can't bring back the old version. You can turn or flip the image back in the editor, but to recover a part you cropped out, [upload your own copy](./upload-media.md) as a new item.

## Related

- [Change a media item's thumbnail](./change-a-thumbnail.md)
- [Add or remove a watermark on your media](./watermark-your-media.md)
- [Edit or delete your media](./edit-or-delete-media.md)
