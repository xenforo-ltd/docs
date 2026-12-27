---
title: Follow the gallery by RSS
description: Subscribe to new media for the whole gallery, a category or an album.
type: how-to
covers:
  - feature:XFMG:rss-feeds
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

RSS lets you follow a website from another app, called a feed reader. The site publishes a feed, a list of its latest items at a fixed address, and the reader checks it for you. The [media gallery](../index.md) has feeds of new pictures, videos and audio: one for the whole gallery, one for each [media category](../concepts/categories.md) that lists media, and one for each [album](../concepts/albums.md). You don't need an account on the board.

## Before you start

- You need a feed reader, which can be an app or a website. XenForo doesn't include one.
- A feed reader isn't logged in to the board, so it gets only what [guests](../../../concepts/groups-and-permissions/built-in-user-groups.md) can see. To check, open the gallery page in a private browser window. If you can't see the media there, [watch the album or category](./watch-gallery-content.md) instead.

## Steps

1. Open the first page of what you want to follow, without filters or sorting:

   - **The whole gallery:** select **Media** in the navigation at the top of the page.
   - **A category or album:** open its own page.

2. Copy the page's address and add `index.rss` to the end. If the address doesn't end in `/`, add that first.

   For example, an album at `https://example.com/media/albums/summer.5/` has its feed at `https://example.com/media/albums/summer.5/index.rss`. Some boards have `index.php?` in the middle of their addresses. Leave it there.

3. In your feed reader, add a feed or subscription and paste the address.

Many readers can also find the feed if you give them the page's own address.

The **RSS** icon at the bottom of every page is the board's feed of threads, not of media.

A category that shows a list of albums has no feed. Follow each album, or the whole gallery. There's also no feed of one member's media.

## Check that it worked

Your feed reader shows the latest media, each with its title, the picture or a player, its description and a link to the item. XenForo names every gallery feed **Media items**, so if you follow several, rename them in your reader.

## Undo the change

Remove the feed in your feed reader. The board keeps no list of who follows its feeds.

## What a feed contains

- **The newest media first**, 48 items by default. That's twice the **Media items per page** [option](../reference/options.md).
- **For the whole gallery**, media from every category and album that guests can view. If an administrator has set **Only show media added within the last X days**, older media is left out.
- **For a category**, only its own media. If it holds nothing but other categories, the feed has their media instead.

## Related

- [Subscribe with RSS](../../../using/getting-around/subscribe-with-rss.md): feeds of threads and featured content
- [Find new and unviewed media](./find-new-media.md)
- [Album privacy](../concepts/album-privacy.md): why an album may not be visible to guests
