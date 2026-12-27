---
title: View a media item
description: Open a media item, step through the gallery in the lightbox, and view or download the full-size image.
type: how-to
covers:
  - feature:XFMG:view-media
  - feature:XFMG:download-original
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A media item is one image, video, audio file or [embed from another site](../concepts/media-types.md) in the [Media Gallery](../index.md). You can look through items quickly in the lightbox, a viewer that opens over the page, or open an item's own page. Anyone who can [see the item in the gallery](./browse-the-gallery.md) can do both, including guests (visitors who aren't logged in) if the board lets them in.

## Steps

The lightbox suits looking through several items. An item's own page is the place to go for one of them.

### Look through items in the lightbox

1. In any list of media, such as the gallery's home page, a category or an [album](../concepts/albums.md), select a thumbnail (small preview). The item opens over the page.
2. Move between items with the arrows at the sides, or with the arrow keys on your keyboard. The lightbox holds the items from the page of the list you were on. For more, close it and go to the next page.
3. To read about the item, [react](../../../concepts/content/reactions.md), rate or comment, use the panel on the right. It opens by itself in a wide window, unless you closed it before. If it stays closed, or in a narrower window, select the double arrow at the top to open it. On a small screen, such as a phone, there's no panel, so open the item's page instead.
4. To close the lightbox, select the cross at the top, or press Escape.

If the item's own page opens instead, the administrators have turned off the **Enable media list lightbox navigation** [option](../reference/options.md).

### Open the item's own page

1. In the list, select the item's title. It's at the bottom of the thumbnail when you point at it, and always there on a touchscreen.
2. To move on, select an arrow at the side of the item, or press the left or right arrow key.
3. To jump further, select a thumbnail in the film strip, the row of small thumbnails under the item. They're from the same album, or the same category if the item isn't in an album.

An older item may have no arrows or film strip, because administrators can set an age limit for them.

### View or download the full-size image

- **In the lightbox:** at the top, select the magnifying glass to zoom in, the arrow leaving a box to open the image in a new tab, or the downward arrow to download it.
- **On the item's page:** under **Share this media** (in the column at the side or, on a narrow screen, near the bottom), copy the address in **Copy image link** and open it in a new tab. Save it from there with your browser.

These work for images only. XenForo has no download button for videos, audio or embeds.

The full-size image can differ from the file that was uploaded. XenForo may have made it smaller to fit the board's limits, and it includes any [watermark](../concepts/watermarks.md), a mark the board adds over the image.

### Get an image without its watermark

You can do this for any item you're allowed to [edit](../posting/edit-or-delete-media.md).

1. Open the item's own page.
2. In your browser's address bar, add `original` to the end of the address, after the last `/`, and press Enter. If there's a page number at the end, such as `page-2`, replace it.
3. Save the image with your browser.

This doesn't change the item. To take the watermark off for everyone, see [Add or remove a watermark on your media](../posting/watermark-your-media.md) or, for another member's image, [Watermark members' media](../moderating/watermark-members-media.md).

## Check that it worked

While an item is open, in the lightbox or on its own page, your browser's address bar shows its address. Copy it to come back later.

## Related

- [View media information and photo details](./view-media-information.md)
- [Comment on media and albums](./comment-on-media.md)
- [Share media or embed it in a post](./share-or-embed-media.md)
- [Bookmark media and albums](./bookmark-media.md)
