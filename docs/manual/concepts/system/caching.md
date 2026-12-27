---
title: Caching
description: The caches XenForo uses (data registry, templates, page cache and an optional cache server), and why data sometimes needs rebuilding.
type: explanation
covers:
  - concept:XF:caches-and-rebuilding
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A cache is a stored copy of something that would take time to work out again. XenForo caches settings, page layouts, counts and more, so that it doesn't repeat the same work for every visitor. This matters to administrators in two situations: when a page shows out-of-date information and the stored copy needs rebuilding, and when a busy board needs less work from its database.

## Caches every board has

XenForo keeps these copies by itself, and updates them when the original changes. There's nothing to turn on.

- **The data registry** is a store in the database for information that almost every page needs, such as the board's [options](../board/options.md), its [styles](../styles-and-languages/styles.md) and the list of active [add-ons](../board/add-ons.md). Reading one stored copy is quicker than collecting it from many places.
- **Templates, phrases and CSS.** [Templates](../styles-and-languages/templates.md) are the page layouts, and [phrases](../styles-and-languages/phrases.md) are the text in them. XenForo turns them into PHP files in advance. It also stores the finished [CSS](../styles-and-languages/css-and-less.md), which controls how pages look.
- **Permissions.** XenForo works out the final [permissions](../groups-and-permissions/permissions.md) for each combination of [user groups](../groups-and-permissions/user-groups.md) and stores the result.
- **Counts and totals.** The number of replies to a [thread](../content/threads-and-posts.md), the last post in a [forum](../forums/index.md) and a member's message count are stored, not counted each time a page opens.

## An optional cache server

By default, the data registry, CSS and visitors' sessions (the record of who is logged in) are read from the database. A self-hosted board can keep copies in a separate cache, which takes that work away from the database. Redis and Memcached are programs built for this. XenForo can also use the web server's own memory (APCu) or files on disk.

XenForo doesn't need a cache server, and it's off until you turn it on in `config.php`, XenForo's settings file on the server. [Set up a cache with Redis or Memcached](../../installing/server/set-up-a-cache.md) has the steps.

Emptying a cache server doesn't lose any of the board's content or settings, because the originals stay in the database. The exception is sessions. They stay in the database unless you choose to move them, and once they're in the cache, emptying it logs out members who didn't select **Stay logged in**.

:::note[XenForo Cloud]
On XenForo Cloud, you can't edit `config.php`, so you can't set up a cache server or the guest page cache described next.
:::

## The guest page cache

The guest page cache stores whole pages and shows the same copy to every guest, which is a visitor who isn't logged in. It helps when many visitors arrive at once from a search engine or a shared link. It's off by default, and it needs a cache of its own in `config.php`: see [Set up guest page caching](../../installing/server/set-up-guest-page-caching.md).

A stored page is used for 5 minutes by default. During that time, guests don't see new posts or other changes to that page. Logged-in members always get a fresh page. If a change you've made appears for you but not in a private browser window, the guest page cache may be the reason. Wait 5 minutes and look again.

## When a stored copy is wrong

XenForo updates its copies when changes are made through the board or the admin control panel. A copy can go wrong when something bypasses that, such as an edit made directly in the database, or when an update is interrupted. Rebuilding works out the copy again from the original data.

There's no single button that clears every cache. What to rebuild depends on what looks wrong. The rebuilds in bold are in **Tools > Data maintenance > Rebuild caches**, and [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md) explains how to run them.

| What looks wrong | What to rebuild |
| --- | --- |
| A thread's reply count or last post | **Rebuild threads** |
| A forum's thread count, message count or last post | **Rebuild threads**, then **Rebuild forums** |
| A member's message count | **Rebuild message counts** |
| A member's [reaction](../content/reactions.md) score | **Rebuild reaction score** |
| A member's count of unread alerts or direct messages | **Rebuild user caches** |
| Search misses content that exists | [The search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md) |
| An add-on's templates, phrases or options are missing | [The add-on](../../running/system/add-ons/rebuild-an-add-on.md) |
| XenForo's own templates, phrases or options are missing | [The master data](../../running/system/logs-and-maintenance/rebuild-master-data.md), which restores them from XenForo's files |

Rebuilding goes through every item of that kind, so it can take a long time on a large board. It runs as a [background job](./background-jobs.md), in small steps.

## Related

- [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)
- [Cache settings in config.php](../../installing/config/cache.md): every setting for the cache server and guest page cache
- [Cache settings cause errors](../../troubleshooting/errors/cache-errors.md)
- [The board is slow](../../troubleshooting/errors/board-is-slow.md)
- [Search and the search index](./search.md)
