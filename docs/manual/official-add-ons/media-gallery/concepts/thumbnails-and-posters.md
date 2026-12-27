---
title: Thumbnails and posters
description: How thumbnails for media and albums and poster images for video are generated and replaced.
type: explanation
covers:
  - concept:XFMG:thumbnails-and-posters
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A thumbnail is the small picture that stands for a media item or an album in the lists of the [XenForo Media Gallery](../index.md). A poster is the larger picture shown in the player before a video or audio file starts. The gallery makes both itself where it can. Members can replace the thumbnail of their own media, and administrators choose the size and whether pictures are made for video and audio.

## Where a thumbnail comes from

It depends on the [type of media](./media-types.md):

- **Image**: a smaller copy of the image, cropped to the thumbnail's shape. It never has a [watermark](./watermarks.md), even if the full image does.
- **Video**: a frame from near the start.
- **Audio**: the cover picture stored inside the audio file, if there is one.
- **Embed**: the preview picture that the other site provides.

Video and audio thumbnails need [FFmpeg](../running/set-up-ffmpeg.md), a separate program on the server, with **Generate thumbnails** turned on. That setting is part of **Enable FFmpeg features** at **Setup > Options > XenForo Media Gallery**. An item with no thumbnail shows an icon for its type instead.

:::note[XenForo Cloud]
On XenForo Cloud, the FFmpeg features are set up for you when your board is created.
:::

## Posters

A poster comes from the same video frame or cover picture as the thumbnail, but it isn't cropped and is up to 1,280 pixels wide. FFmpeg makes it if **Generate posters** is turned on. An item with no poster shows its thumbnail in the player.

Images and embeds don't have posters.

## Custom thumbnails

Anyone who can edit a media item can [upload a different picture](../posting/change-a-thumbnail.md) as its thumbnail. This is useful when a video's automatic frame is dark or blurred. For video and audio, the same picture also becomes the poster, and it works without FFmpeg.

Going back to the default thumbnail deletes the custom one.

## Album thumbnails

An [album](./albums.md) shows a grid made from the thumbnails of its newest visible items, up to four of them. The gallery makes it again whenever an item is added to the album or removed from it, or an item's thumbnail changes. You can't upload a thumbnail for an album.

## Thumbnail size

**Maximum thumbnail dimensions**, also at **Setup > Options > XenForo Media Gallery**, sets the width and height of all thumbnails. The default is 300 by 300 pixels.

A new size applies to media added from then on. To change existing pictures, [rebuild the media thumbnails, then the album thumbnails](../running/rebuild-gallery-data.md). Custom thumbnails are kept and made again at the new size.

Rebuilding makes each default thumbnail again from its source, such as the video or the other site's picture, so a thumbnail that can't be made again is lost. If FFmpeg thumbnails are turned off, video and audio items lose their automatic thumbnails. An embed loses its thumbnail if the other site no longer provides a picture.

## Related

- [Change a media item's thumbnail](../posting/change-a-thumbnail.md)
- [Set up FFmpeg for video and audio](../running/set-up-ffmpeg.md)
- [Rebuild gallery data](../running/rebuild-gallery-data.md)
- [Video or audio uploads aren't processed](../running/video-uploads-fail.md): includes videos with no thumbnail
- [Media Gallery options](../reference/options.md)
