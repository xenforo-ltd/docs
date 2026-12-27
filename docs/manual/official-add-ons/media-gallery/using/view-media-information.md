---
title: View media information and photo details
description: See who added an item, its statistics, custom fields and the camera (EXIF) details of a photo.
type: how-to
covers:
  - feature:XFMG:media-information
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Each media item (an image, video, audio file or embed in the [Media Gallery](../index.md)) has details beside it: who added it, how often it's been viewed, and, for some photos, the camera settings. Anyone who can [view the item](./view-a-media-item.md) can see them.

## Steps

1. Select the item's title in a list of media to open its own page.
2. Under the item, read its title, who added it and when, any [tags](../../../using/finding-content/browse-tags.md) (keywords), and the description. If a long description is cut short, select **Click to expand...**.
3. Find the **Media information** block. It's to the right of the comments, or below them on a narrow screen. It shows:
   - **Media category** or **Album**: where the item is. Select the name to go there. An item in an album can have both.
   - **Added by** and **Date added**.
   - **View count** and **Comment count**.
   - **Rating**: the average, in stars, and the number of ratings. See [Rate media and albums](./rate-media.md).
4. For a photo, find the **Image metadata** block. The next section explains it.

In the lightbox, the viewer that opens over a list of media, the same details are in the panel on the right. Select **Media information** or **Image metadata** there to open that section.

### Read a photo's camera details

Cameras and phones store details, called EXIF data, inside the photos they take. XenForo reads them from JPEG images when they're uploaded, and **Image metadata** shows the ones it finds:

| Label | What it tells you |
| --- | --- |
| **Device** | The make and model of the camera or phone |
| **Aperture** | How wide the lens was open, such as ƒ/2.8 |
| **Focal length** | How far the lens was zoomed, in millimeters |
| **Exposure time** | How long the photo took, in seconds |
| **ISO** | How sensitive to light the camera was set to be |
| **Flash** | Whether the flash fired |
| **Filename** | The name of the uploaded file |
| **File size** | The size of the file |
| **Date taken** | The date and time set on the camera |
| **Dimensions** | The width and height, in pixels |

Everyone who can view the item can see these details, and there's no setting to hide them for one photo. To keep them private, remove them from your photo before you [upload it](../posting/upload-media.md).

### Find the board's own fields

Administrators can add [custom fields](../../../concepts/content/custom-fields.md) ([how to create them](../running/create-media-fields.md)), such as the place a photo was taken. A field that was filled in is under the description, in **Media information**, in a block called **Extra information**, or in a block with the field's own name.

## Check that it worked

You see at least **Added by**, **Date added** and the counts for every item. If there's no **Image metadata** block, XenForo found no details in the file. That's normal for videos, audio, embeds and images that aren't JPEGs. For a photo saved by an app that removes the camera details, the block can still show the file's name, size and dimensions.

## Related

- [View a media item](./view-a-media-item.md)
- [Tag a member in an image](../posting/tag-a-member-in-an-image.md): what **Tagged in this image** shows
- [Attachment mirroring](../concepts/attachment-mirroring.md): why an item says **Originally posted in**
- [Filter and sort media and albums](./filter-and-sort-media.md)
