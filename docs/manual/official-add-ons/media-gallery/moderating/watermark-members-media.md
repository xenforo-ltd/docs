---
title: Watermark members' media
description: Add your board's watermark to images that members uploaded, or take it off.
type: how-to
covers:
  - mod-action:XFMG:watermark-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A [watermark](../concepts/watermarks.md) is a small picture, such as your board's logo, placed on an image to show where it came from. [Moderators](../../../moderating/concepts/moderators.md) can add it to images that other members uploaded, or remove it. You need the **Add/remove watermark from any media items** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Before you start

- An administrator must have [set up watermarking](../running/set-up-watermarking.md). You can remove watermarks even if it has since been turned off.
- You also need **Use inline moderation on media items**, which gives you the checkboxes for selecting other members' media.
- It works on uploaded images, but not on GIFs, videos, audio or media from other sites.
- If an image was [copied into the gallery from a forum post](../concepts/attachment-mirroring.md), watermarking it changes the image in the post too, and so does removing the watermark.

## Steps

1. Select the images, in one of these ways:
   - In a list of media, such as an [album](../concepts/albums.md) or [category](../concepts/categories.md), select the checkbox on each thumbnail.
   - On an image's own page, open the **•••** menu beside **Watch** and select **Select for moderation**.

   A bar opens at the bottom of the page and shows how many you've selected.

2. In the bar, open **Choose action...** and select **Watermark media items...** or **Unwatermark media items...**. If one is missing, you may have selected something that it doesn't work on. See [Use inline moderation](../../../moderating/basics/inline-moderation.md).

3. Select **Go**.

4. Select **Watermark** or **Remove watermark** to confirm.

If an image already has a watermark, adding it again replaces it with the current one.

XenForo doesn't tell the member about either change.

## Check that it worked

Open one of the images. The watermark is in the bottom-right corner, or it's gone.

## Undo the change

Do the opposite action on the same images. XenForo keeps a copy of the image without the watermark, so removing it brings that copy back.

## Related

- [Add or remove a watermark on your media](../posting/watermark-your-media.md): for your own images
- [Moderate several gallery items at once](./moderate-several-items.md)
