---
title: Browse a search forum
description: Use a forum list entry that shows a saved, self-updating list of matching threads.
type: how-to
covers:
  - feature:XF:search-forums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A search forum is an entry in the [forum list](./read-the-forum-list.md) that gathers matching [threads](../../concepts/content/threads-and-posts.md) from other [forums](../../concepts/forums/index.md), such as every thread labeled "Bug". An administrator chooses what it matches, and XenForo keeps the list up to date. Use one to follow a subject that's spread over several forums. Anyone who can see the entry can open it, and you see only the threads you have [permission](../../concepts/groups-and-permissions/permissions.md) to view.

## Steps

1. In the forum list, select an entry with a magnifying glass icon.
2. Read the list as you would any [thread list](./read-a-thread-list.md). Under each title is the name of the forum the thread is in. Select it to open that forum.
3. Select a thread's title to open it. You can read and reply as usual, because it's the same thread, not a copy.

## How it differs from a forum

- **You can't post in it.** **Post thread...** at the top asks which forum to post in. Your thread appears in the search forum only if it matches.
- **You can't sort, filter or watch it.** The administrator sets the order. [Sticky threads](./read-a-thread-list.md#what-the-icons-mean) aren't kept at the top.
- **It can be a few minutes behind.** XenForo keeps the list for 10 minutes before it looks for matches again, unless the administrator has chosen another time.
- **It has a maximum length.** In the forum list, a plus sign after the number of threads, such as "200+", means the search forum has reached it, so there may be more matching threads than it shows.
- **Its counts can be higher than what you see.** The numbers in the forum list include matching threads you can't view.
- **Its entry is never marked as unread.** Inside it, the titles of threads with unread posts are bold as usual.

## Check that it worked

The search forum's name is at the top of the page, with the matching threads below it. "There are no threads matching this search forum." means that nothing matches, or that you can't view the threads that do.

## Related

- [Search the board](../finding-content/search-the-board.md): run a search of your own
- [Watch a forum](../notifications/watch-a-forum.md): follow one of the forums the threads come from
- [Create a search forum](../../running/forums-and-content/nodes/create-a-search-forum.md): for administrators
