---
title: Watermarks
description: How images are watermarked on upload, who is exempt, and who can add or remove a watermark afterwards.
type: explanation
covers:
  - concept:XFMG:watermarking
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A watermark is a small picture, such as your board's logo, that the [XenForo Media Gallery](../index.md) adds to a corner of members' images. It shows where an image came from if somebody copies it. Administrators [turn watermarks on and upload the picture](../running/set-up-watermarking.md). They're off by default.

## What a watermarked image looks like

The watermark goes in the bottom right corner, slightly see-through. XenForo scales it to fit within a fifth of the image's width and 15% of its height, so it suits both small and large images. Use a picture with a transparent background, or the watermark shows as a solid box.

Only images that members upload can have one. GIF files, videos and embedded media never do, although a server with **Image optimization** turned on may convert an uploaded GIF to WebP, which can. [Thumbnails](./thumbnails-and-posters.md) don't show the watermark either.

## Which images get one

While watermarks are on, XenForo adds one to every image as it's uploaded, unless the member has the **Add media items without watermark** [permission](../../../concepts/groups-and-permissions/permissions.md). Nobody has it at first, not even administrators. You can give it to a whole [user group](../../../concepts/groups-and-permissions/user-groups.md), or [for one media category only](../running/set-category-permissions.md).

Turning watermarks on doesn't change images that are already in the gallery. To add one to those, use [batch update](../running/batch-update-media.md), which changes many items at once. [Mirrored forum attachments](./attachment-mirroring.md) don't get one automatically either.

## Who can add or remove one later

Two permissions control this:

- **Add/remove watermark from own media items** is for members and [their own images](../posting/watermark-your-media.md). Nobody has it at first.
- **Add/remove watermark from any media items** is for moderators and [everybody's images](../moderating/watermark-members-media.md). When you install the add-on, it goes to anyone who can edit any media item.

Adding a watermark by hand works only while watermarks are turned on. Removing one always works.

## The original image

XenForo keeps a copy of each image as it was before the watermark. Removing the watermark brings that copy back, so nothing is lost. If somebody crops or rotates a watermarked image, XenForo edits the original, and adds the watermark again if watermarks are still turned on.

People who can edit an image can also reach its original without the watermark. Everyone else sees only the watermarked version.

## Changing the watermark picture

A new picture applies to images uploaded from then on. Images that already have a watermark keep the old one until you run the **XFMG: Update media watermarks** tool: see [Rebuild gallery data](../running/rebuild-gallery-data.md). It replaces the old watermark, and leaves images without one alone.

## Related

- [Set up watermarking](../running/set-up-watermarking.md)
- [Add or remove a watermark on your media](../posting/watermark-your-media.md)
- [Watermark members' media](../moderating/watermark-members-media.md)
- [Media Gallery media and upload quota permissions](../reference/permissions/media-and-upload-quota.md)
