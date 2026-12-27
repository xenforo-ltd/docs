---
title: Feature or unfeature media items
description: Add images, video or audio to the board's featured content, change how they look there, or remove them.
type: how-to
covers:
  - mod-action:XFMG:feature-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Featuring a media item from [XenForo Media Gallery](../index.md) adds it to the board's [featured content](../../../using/finding-content/featured-content.md), a page that highlights the best or most important things on the board. It's a task for a [moderator](../../../moderating/concepts/moderators.md) with the **Feature / unfeature media items** [permission](../../../concepts/groups-and-permissions/permissions.md). You can feature images, video, audio and embedded media, but not whole albums.

## Before you start

- To feature or unfeature several items at once, you also need the **Use inline moderation on media items** permission.

## Steps

### Feature a media item

1. Open the media item, select the **•••** button near **Watch**, then select **Feature media item**.
2. To change how it looks in featured content, select **Customize** and fill in any of these. Whatever you leave blank comes from the media item.
   - **Feature title** replaces the item's title.
   - **Feature snippet** replaces its description.
   - **Feature image** replaces the image itself or, for other media, its [poster or thumbnail](../concepts/thumbnails-and-posters.md). Use one that's at least 640x640 pixels.
3. If guests can't see the item, the form also has an **Always visible** checkbox. Leave it clear unless you want everyone to see the title, snippet and image, including people who aren't allowed to open the item.
4. Select **Feature**.

To feature several, select them with [the checkboxes](./moderate-several-items.md), choose **Feature media items** in the bar that opens, then select **Go**. They're featured with their own titles, descriptions and images.

### Change how a featured item looks

1. Open the media item, then select **•••** and **Manage feature**.
2. Under **Customize**, change the title, snippet or image. To move the item up or down in featured content, change **Featured date**: the latest comes first.
3. Select **Save**.

## Check that it worked

Go to **What's new > Featured content**. The item is at the top, unless you gave it an earlier date. It also has a **Featured** label under its title in the gallery.

## Undo the change

1. Open the media item, then select **•••** and **Manage feature**.
2. Select **Unfeature...**, then **Unfeature** to confirm.

For several, select them, choose **Unfeature media items** in the bar and select **Go**. The media stays in the gallery, but any title, snippet or image you gave the feature is deleted.

## Related

- [Feature new media automatically](../running/auto-feature-a-category.md): how administrators feature everything added to a category
- [Feature or unfeature threads](../../../moderating/threads/feature-a-thread.md)
- [Filter and sort media and albums](../using/filter-and-sort-media.md): show only featured media in the gallery
