---
title: Add or remove a watermark on your media
description: Watermark your images, or remove a watermark, by selecting them in a list.
type: how-to
covers:
  - feature:XFMG:watermark-own-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A [watermark](../concepts/watermarks.md) is a small picture, such as the board's logo, that XenForo places in the bottom-right corner of an image. An administrator chooses it for the whole [Media Gallery](../index.md), and XenForo may add it when you upload. You can add it to your own images later, or remove it, if your [user group](../../../concepts/groups-and-permissions/user-groups.md) has the **Add/remove watermark from own media items** [permission](../../../concepts/groups-and-permissions/permissions.md). Members don't have it by default.

## Before you start

- To add a watermark, an administrator must have [set up watermarking](../running/set-up-watermarking.md). You can remove one even if they've since turned it off.
- Only images you uploaded can have a watermark, and GIF images can't.
- Adding a watermark to an image that already has one puts a second one on top. To replace an old watermark, remove it first.
- If an image was [copied into the gallery from a forum post](../concepts/attachment-mirroring.md), watermarking it changes the image in the post too.

## Steps

1. Select the **Media** tab in the board's [main navigation](../../../using/getting-around/get-around-the-board.md), then **Your content**. The list of your media opens. On a narrow screen, the main navigation is behind the button with three lines.
2. Point at an image and select the checkbox in its top-left corner. Do the same for any others. A bar opens at the bottom of the page.
3. In the bar, open **Choose action...** and choose **Watermark media items...** or **Unwatermark media items...**.
4. Select **Go**. XenForo asks you to confirm and says how many items you selected.
5. Select **Watermark** or **Remove watermark**.

You can also select images from the list in an [album](../concepts/albums.md) or [category](../concepts/categories.md).

The menu offers an action only if you can use it on everything you selected. If one is missing, select **Deselect all** and **Go**, then try again without any videos, audio, GIF images or items from other sites.

## Check that it worked

Open one of the images. The watermark is in the bottom-right corner, or gone.

## Undo the change

Select the images again and choose the opposite action. XenForo keeps the clean image while the watermark is on, so removing it brings back the image as it was.

## Related

- [Watermarks](../concepts/watermarks.md): when XenForo adds one, and who is exempt
- [Watermark members' media](../moderating/watermark-members-media.md): for moderators
- [Crop, rotate or flip an image](./crop-rotate-or-flip-an-image.md)
