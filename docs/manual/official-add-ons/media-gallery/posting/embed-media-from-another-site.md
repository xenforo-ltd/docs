---
title: Add media from another site
description: Add a video or other item to the gallery by pasting its URL from a supported media site.
type: how-to
covers:
  - feature:XFMG:embed-external-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

If a video, track or picture is already on a site such as YouTube, members with the **Add media items** [permission](../../../concepts/groups-and-permissions/permissions.md) can add it to the [Media Gallery](../index.md) by pasting its address, with no file to upload. It gets its own page in the gallery, with comments and ratings like any other [media item](../concepts/media-types.md), but it still plays from the other site. If it's removed there, it stops working here.

Only sites the board's administrators have approved work. To show a video inside a post instead, see [Embed media and links](../../../using/editor/embed-media.md).

## Before you start

- You need to be logged in. To add to a personal album, you also need **Embed media in album**.
- Copy the address of the item's own page on the other site, not of a channel or search page.

## Steps

1. Select **Media** in the navigation at the top of the page. On a narrow screen, select the button with three lines at the left of the navigation bar first.
2. Select **Add media...**. A window lists the places you can add media to.
3. Select a [media category](../concepts/categories.md), or **Add media to existing album...** to choose an [album](../concepts/albums.md).
4. Select **Embed media**. A window opens. If the button isn't there, this place doesn't accept media from other sites, or you don't have permission to add it.
5. Paste the address into **Enter media URL**. The window closes and the item appears in the form. If you type the address instead, select **Continue**.
6. Check the **Title** and **Description**. XenForo fills them in from the other site when it can.
7. To add more, select **Embed media** again. You can also add files with **Upload file**.
8. Select **Save**.

If the address isn't accepted:

- **"The pasted text does not appear to be a valid URL."** Copy the whole address, including `https://`.
- **"The specified URL cannot be embedded as media."** The site isn't approved, or XenForo doesn't recognize the address. The window lists the **Approved sites**. An administrator can [add a media site](../../../running/forums-and-content/posting/add-a-media-site.md).

## Check that it worked

The page of the first item you added opens, with the other site's player or picture on it. Items from other sites are never converted and don't use your [storage quota](../concepts/storage-quotas.md), but a moderator may have to approve them first. See [Your upload isn't showing yet](./upload-not-showing.md).

## Undo the change

[Delete the media item](./edit-or-delete-media.md) from the gallery. The original stays on the other site. If you pasted the wrong address, edit the item and change it instead.

## Related

- [Upload media](./upload-media.md): add files from your own device
- [Move your media](./move-your-media.md)
- [Change a media item's thumbnail](./change-a-thumbnail.md)
