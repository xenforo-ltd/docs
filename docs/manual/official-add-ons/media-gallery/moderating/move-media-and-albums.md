---
title: Move media and albums
description: Move members' media items and albums to another album or category.
type: how-to
covers:
  - mod-action:XFMG:move-media
  - mod-action:XFMG:move-albums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

In [XenForo Media Gallery](../index.md), a media item belongs to a [category](../concepts/categories.md) or an [album](../concepts/albums.md), and an album can belong to a category. [Moderators](../../../moderating/concepts/moderators.md) can move either one, for example when a member adds a photo to the wrong place. You need the **Move any media items** or **Move any album** [permission](../../../concepts/groups-and-permissions/permissions.md).

A move can change who sees the content, because its new place decides that.

## Before you start

- A media item can go to a category of the type **Media items only**, or to an album. An album can go to a category of the type **Albums only**, or to no category, which makes it a [personal album](../concepts/albums.md).
- You can only choose categories you can view.
- To move several at once, you also need **Use inline moderation on media items** or **Use inline moderation on albums**.
- Before you move a personal album, note who can view it, in the **Album privacy** block on its page, including any names. The move replaces that setting, and XenForo doesn't restore it.

## Steps

### Move a media item

1. Open the media item, select the **•••** button near **Watch**, then select **Move media item**.

2. Under **Move media item to**, choose where it goes:

   - **Media category**, then choose the category.
   - **Album**, then **Existing album**. Open the album in another browser tab, copy its address and paste it into **Enter existing album URL:**.

   Avoid **Create personal album** for a member's media. The album it creates belongs to you, and its privacy is **Album owner only**, so the member can no longer see their own item.

3. To tell the owner, select **Notify author of this action.** and enter a reason if you want to.

4. Select **Save**.

"The selected album/category does not support this media type." means that the category doesn't allow that kind of media or, for a personal album, that you aren't allowed to upload it.

### Move an album

1. Open the album, select the **•••** button near **Watch**, then select **Move album**.

2. Choose the **Destination category**. For no category, choose **(No category)**. Don't choose it if your board has personal albums turned off, or nobody will be able to open the album.

3. **Notify author of this action.** is selected to begin with. Enter a reason, or clear it if you don't want to tell the owner.

   :::warning
   Moving an album replaces its view [privacy setting](../concepts/album-privacy.md). In a category, everyone who can view the category can see the album, even if it was private. With no category, it gets the board's default for personal albums, which is **Everyone** unless an administrator has changed it.
   :::

4. Select **Save**. All the media in the album moves with it.

**Notify members watching the destination category** has no effect: XenForo doesn't notify them when an album is moved.

### Move several at once

1. Select the checkbox on each media item or album, as in [Moderate several gallery items at once](./moderate-several-items.md).
2. In the bar, choose **Move media items...** or **Move albums...** and select **Go**.
3. Fill in the form, as for one item, and select **Move**.

Each album you move this way has its view privacy replaced, as described under [Move an album](#move-an-album).

For media items, there are two differences. XenForo doesn't check that the new place allows each type of media, and it doesn't send the owners an alert, even if you select **Notify author of this action.** To alert them, move the items one at a time.

## Check that it worked

XenForo opens the item you moved or, after moving several, their new category or album (or the list of albums, for albums with no category). The links above the title show where it is now.

If you moved an album, check **Album privacy** on its page.

## Undo the change

Move the item or album back the same way. A personal album doesn't get its old privacy back, so [set it again](./change-members-album-privacy.md).

## Related

- [Move your media](../posting/move-your-media.md) and [Move your album to another category](../albums/move-an-album.md): what members can do themselves
- [Feature new media automatically](../running/auto-feature-a-category.md): why moving an item can feature or unfeature it
- [Batch update media and albums](../running/batch-update-media.md): for administrators
