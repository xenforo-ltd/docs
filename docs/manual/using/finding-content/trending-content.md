---
title: Browse trending content
description: Find what's popular on the board, where it shows a Trending content block.
type: how-to
covers:
  - feature:XF:trending-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Trending content is what's popular on the [board](../../concepts/board/index.md) at the moment. XenForo picks it automatically from recent activity, unlike [featured content](./featured-content.md), which the board's staff choose. Anyone can use it, with or without an account, on a board that shows it.

## Steps

1. Open the board's [forum list](../forums/read-the-forum-list.md), or select **What's new** at the top of the page (on a narrow screen, the lightning bolt icon at the top right).
2. Find the **Trending content** block. It's normally in the column beside the main content, which moves below the content on a narrow screen. Administrators can put it elsewhere, show it without a heading or leave it out.
3. Select a title to open that item.

The block is a short list with no page of its own, so there's no longer list to open and nothing to filter.

## Check that it worked

The titles in the block open content with recent activity. If there's no block, the board doesn't use it, or there's no recent activity that you can see. Try [New posts](./whats-new.md#read-new-posts) instead.

## How content gets on the list

Unless the administrators have changed the settings:

- Replies, views and positive [reactions](../../concepts/content/reactions.md) to the first post all raise a [thread's](../../concepts/content/threads-and-posts.md) score. A reply counts for much more than a view.
- Only activity from the last 7 days counts, and the most recent counts for more.
- The list is worked out again about every 15 minutes, so it doesn't react at once.

Boards with [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md) or [XenForo Resource Manager](../../official-add-ons/resource-manager/index.md) can show trending media and resources too. You see only items you have permission to view, and nothing by members you [ignore](../profiles/ignore-a-member.md), so your list can differ from someone else's.

## Related

- [Use the What's new area](./whats-new.md): every thread with recent posts
- [Browse featured content](./featured-content.md)
- [Set up a widget](../../running/appearance/navigation-and-widgets/set-up-a-widget.md): for administrators, how to add or change a block like this one
