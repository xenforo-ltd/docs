---
title: XenForo Media Gallery
description: What the add-on is and how members use it to share images, video, audio and embedded media outside forum threads.
type: explanation
covers:
  - concept:XFMG:media-gallery
  - acp-navigation:XFMG:xfmg
  - route:XFMG:public:media
replaces:
  - /manual/official-addons/media-gallery
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo Media Gallery is an [official add-on](../index.md) that gives your [board](../../concepts/board/index.md) a gallery: a place where members share images, videos and audio outside forum [threads](../../concepts/content/threads-and-posts.md). Members add and browse media on the board. Administrators set the gallery up in the [admin control panel](../../running/system/admin-control-panel/index.md), and [moderators](../../moderating/concepts/moderators.md) look after what's posted.

A picture attached to a post is part of that conversation, and gets harder to find as the thread grows. In the gallery, each picture has its own page and stays easy to browse. A photography board, for example, might have a category for each kind of photo, with members keeping their own work in albums.

## What the gallery holds

Each thing in the gallery is a media item. There are [four types](./concepts/media-types.md): images, videos, audio files, and embeds, which are media from other sites, such as a YouTube video, played on your board. An item has its own page with a title, and can have a description. Members with [permission](../../concepts/groups-and-permissions/permissions.md) can comment on it, rate it and [react to it](../../concepts/content/reactions.md), for example with a like.

Items are kept in two kinds of place:

- [Categories](./concepts/categories.md) are created by administrators. A category can hold media items, hold albums, or only group other categories.
- [Albums](./concepts/albums.md) are created by members to keep their own items together. An album can be inside a category that allows albums. It can also be a personal album, outside any category, and then its owner can choose [who can see it](./concepts/album-privacy.md), if they have permission to.

## Where to find it

On the board, the gallery is the **Media** tab in the [navigation](../../concepts/board/public-navigation.md) at the top of the page. Its address is your board's address followed by `/media/`, or `/index.php?media/` if the board doesn't use [friendly URLs](../../installing/server/set-up-friendly-urls.md). It opens on the latest media the person is allowed to see, with a list of categories beside it. Members who can add media also see **Add media...** there.

In the admin control panel, the add-on adds a **Media** menu. It has the categories, [custom fields](../../concepts/content/custom-fields.md) for extra details about each item, and tools for changing many items at once. You need the **Manage media gallery** [admin permission](../../concepts/groups-and-permissions/administrators.md) to see it. The add-on's settings are with the rest of the board's, at **Setup > Options > XenForo Media Gallery**.

## What you start with

After you [install the add-on](../../running/system/add-ons/install-official-add-ons.md), the gallery works straight away. It has one category, called "Example category", which accepts all four types of media, and personal albums are turned on. Check three things before you tell members about the gallery:

- **Who can use it.** The add-on copies its [permissions](./concepts/permissions.md) from your forum ones. [User groups](../../concepts/groups-and-permissions/user-groups.md) that can view forums can view the gallery, and members who can post threads can add media, create albums and comment. [Check that this suits your board](./running/set-up-gallery-permissions.md).
- **How much members can upload.** The add-on sets no limit on file size or on the total each member can store, so only your server's own upload limit applies until you [set your own limits](./running/set-upload-limits.md).
- **Categories.** [Create the ones you want](./running/create-a-category.md), then [edit or delete the example](./running/manage-categories.md).

Some videos and audio files need converting before a browser can play them. The gallery refuses those files unless [FFmpeg](./running/set-up-ffmpeg.md), a separate program that converts media, is set up on the server.

:::note[XenForo Cloud]
On XenForo Cloud, FFmpeg is set up for you, and Media Gallery is [included in every plan](../index.md#get-an-official-add-on).
:::

## Use the gallery

- [The Media Gallery for members](./using/index.md): browse, comment on, rate and share media
- [Media uploads](./posting/index.md): add your own media, then edit, move or delete it
- [Albums](./albums/index.md): create an album and choose who sees it

## Run the gallery

- [Media Gallery administration](./running/index.md): categories, permissions, limits, watermarks and video
- [Media Gallery moderation](./moderating/index.md): approve, edit, move and delete members' media
- [Media Gallery imports](./importing/index.md): bring in a gallery from other software

## Understand and look things up

- [Media Gallery concepts](./concepts/index.md): how categories, albums, quotas and the rest work
- [Media Gallery reference](./reference/index.md): every option, permission and widget the add-on adds

## Related

- [Install official add-ons](../../running/system/add-ons/install-official-add-ons.md): get the gallery onto a self-hosted board
- [Buy add-ons and extras for a license](../../account/licenses/buy-add-ons-and-extras.md)
- [Media embeds, oEmbed and URL unfurling](../../concepts/content/media-embeds.md): media from other sites, in posts
