---
title: Subscribe with RSS
description: Follow the whole board, a forum, a search forum or featured content in a feed reader.
type: how-to
covers:
  - feature:XF:rss-feeds
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

RSS is a way to follow a website from another app, called a feed reader. The site publishes a feed, a list of its latest items at a fixed address, and the reader checks it for you. XenForo has feeds of [threads](../../concepts/content/threads-and-posts.md) and of featured content, the items that staff have picked out. Anyone can use them, without an account on the board.

## Before you start

- You need a feed reader, which can be an app or a website. XenForo doesn't include one.
- A feed reader isn't logged in to the board, so it gets only what [guests](../../concepts/groups-and-permissions/built-in-user-groups.md) can see. To follow a private forum, [watch it](../notifications/watch-a-forum.md) instead.

## Steps

1. Get the address of the feed you want:

   | To follow | Feed address |
   | --- | --- |
   | The whole board | Go to the bottom of any page and copy the link of the **RSS** icon. With a mouse, right-click the icon. On a touchscreen, touch and hold it. |
   | One [forum](../../concepts/forums/index.md) | Open the forum's first page, copy its address and add `index.rss` to the end |
   | One [search forum](../forums/search-forums.md), a forum list entry that gathers matching threads | The same: the search forum's address, then `index.rss` |
   | [Featured content](../finding-content/featured-content.md) | Select **What's new**, then **Featured content**, copy the page's address and add `index.rss` to the end |

   For example, a forum at `https://example.com/forums/news.5/` has its feed at `https://example.com/forums/news.5/index.rss`. If the list is filtered or sorted, clear that first, so the address is only the forum's own. Some boards have `index.php?` in the middle of their addresses. Leave it there.

2. In your feed reader, add a feed or subscription and paste the address.

Many readers can also find the feed themselves if you give them the address of the forum, the search forum or the featured content page.

## Check that it worked

Your feed reader shows the feed's name, such as the forum's title, and a list of threads, or of featured items. Each thread has its title, author and the start of its first post, and links to the thread on the board.

## Undo the change

Remove the feed in your feed reader. The board keeps no list of who follows its feeds.

## What a feed contains

- **Threads with the latest replies**, 20 of them by default. An older thread comes back into the feed when someone replies, but the feed shows its first post, not the reply. A search forum's feed has the first 20 threads in that search forum's own order.
- **For the whole board**, only threads started or replied to in the last 30 days by default. Forums that an administrator has left out of **New posts** aren't included.
- **For featured content**, the title and short text of each item.

If you run the board, **Discussion content RSS snippet length** in **Setup > Options > Threads, discussions and direct messages** sets [how much of the first post](../../reference/options/threads-discussions-and-direct-messages.md) is in a feed. It's 500 characters by default, and it's an [advanced option](../../running/system/admin-control-panel/show-advanced-options.md), hidden until you show those.

## Related

- [Follow the gallery by RSS](../../official-add-ons/media-gallery/using/follow-the-gallery-by-rss.md): feeds of the Media Gallery add-on
- [Import an RSS feed into a forum](../../running/forums-and-content/nodes/import-an-rss-feed.md): the other direction, for administrators
