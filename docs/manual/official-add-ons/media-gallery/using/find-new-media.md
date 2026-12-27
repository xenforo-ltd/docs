---
title: Find new and unviewed media
description: Use the unviewed counter, What's new pages and Mark viewed.
type: how-to
covers:
  - feature:XFMG:unviewed-and-new
  - route:XFMG:public:whats-new/media
  - route:XFMG:public:whats-new/media-comments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

When you're [logged in](../../../using/account/log-in.md), XenForo remembers which items in the [media gallery](../index.md) you've viewed and which comments on them you've read. You can list only what you haven't seen, or mark everything as viewed and start fresh. Guests (visitors who aren't logged in) can open the same lists if they have [permission](../../../concepts/groups-and-permissions/permissions.md) to view the gallery, but see everything recent and can't filter it.

## Steps

### See new media

1. Select [**What's new**](../../../using/finding-content/whats-new.md) in the navigation bar at the top of the page. On a narrow screen, select the lightning bolt icon at the top right.
2. Select **New media**. If you're logged in, the list starts with only the media you haven't viewed, newest first.
3. Select an item to [view it](./view-a-media-item.md).

The list goes back 30 days unless the board's administrators have changed that. Older media never counts as unviewed.

### Choose what New media shows

1. Select **Filters** above the list.
2. Choose **Unviewed media**, **Watched media** (items you [watch](./watch-gallery-content.md)), **Your media**, or a combination. An item must match all of them.
3. To use these filters each time you open **New media**, select **Save as default**.
4. Select **Filter**.

If you choose only **Watched media** or only **Your media**, the list isn't limited to the last 30 days.

### See new comments

1. Select **What's new**, as above, then **New media comments**. It lists the media items and [albums](../concepts/albums.md) that have new comments, with the latest comment first. If you're logged in, it starts with only those that have comments you haven't read.
2. Select an item's title to go to the first comment you haven't read.

To include comments you've read, select **Filters**, clear **Unread comments** and select **Filter**.

### Mark media as viewed

1. Select **Media** in the navigation bar, then **Mark media viewed** above the list.
2. Select **Mark media viewed** to confirm.

This covers all the media you can view, and marks the comments on it as read. Comments on albums stay unread until you open the album.

To mark one category or album instead, open it, select **Mark viewed** above the list, then confirm. For a [category](../concepts/categories.md):

- the categories inside it aren't included
- if the board has [personal albums](../concepts/albums.md), the media in all of those is marked as viewed too

Pages that list albums don't have the button. Open an album in the list instead.

### Use the counter on the Media tab

Some boards show the number of items you haven't viewed on the **Media** tab. New uploads can take a while to be counted, because XenForo doesn't recount on every page. The counter is off unless an administrator turns on **Display unviewed media counter** at **Setup > Options > XenForo Media Gallery** in the [admin control panel](../../../running/system/admin-control-panel/index.md).

## Check that it worked

After you mark everything as viewed, **New media** says "You have no unviewed media. You may view all latest media instead." Select the link in the message to see every recent item.

## Undo the change

You can't mark media as unviewed again.

To replace filters you saved, open **Filters** again, choose the ones you want (**Unviewed media** or **Unread comments** is what every member starts with), then select **Save as default** and **Filter**.

## Related

- [Watch media, albums and categories](./watch-gallery-content.md): have the board tell you about new media and comments
- [Use the What's new area](../../../using/finding-content/whats-new.md): new posts and other new content
- [Media Gallery options](../reference/options.md): for administrators, including the counter
