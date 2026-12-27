---
title: Sort and filter a thread list
description: Filter a forum by prefix, starter, date, type or featured status, change the sort order and return to the default.
type: how-to
covers:
  - feature:XF:sort-filter-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

You can change the order of a [forum's](../../concepts/forums/index.md) [thread](../../concepts/content/threads-and-posts.md) list, or show only some of its threads, such as those one member started. Use this in a busy forum when you know roughly what you're looking for. Anyone who can view the forum can do it. It changes only what you see, not what others see.

## Steps

1. Open the forum, then select **Filters** at the top right of the [thread list](./read-a-thread-list.md).
2. Under **Show only:**, set one or more of the choices below. A thread must match all of them.
3. In **Sort by**, choose what to sort by and the direction.
4. Select **Filter**. The list reloads, with a label above it for each choice you made.

| Choice | What it does |
| --- | --- |
| **Featured threads** | Shows only threads that the board's staff have [featured](../finding-content/featured-content.md) |
| **Prefix** | Shows threads with one [prefix](./thread-prefixes.md), the label before a title. It appears only if the forum has prefixes. |
| **Started by** | Shows threads one member started. Enter their username and select it from the suggestions. A name that doesn't match a member is ignored. |
| **Last updated** | Shows threads with a post in the time you choose, from **7 days** to **1 year**, or **Any time** |
| **Thread type** | Shows one [type of thread](../../concepts/forums/thread-types.md), such as polls. It appears only if the forum allows more than one type. |

[Question forums](./question-forums.md) and [suggestion forums](./suggestion-forums.md) have extra choices here, and tabs above the list for the most common ones.

### Choose a sort order

- **Last message**: when the latest post was made. This is the usual order.
- **First message**: when the thread was started.
- **Title**: alphabetical order.
- **Replies** or **Views**: how busy the thread is.
- **First message reaction score**: how other members [reacted](../../concepts/content/reactions.md) to the first post.
- **Votes**: the score from members' votes, in suggestion forums only.

**Descending** puts the newest or highest first. **Ascending** puts the oldest or lowest first, and titles from A to Z.

## Check that it worked

The labels above the list show the filters and order in use. "There are no threads matching your filters." means you need to remove one.

Two things can make the list look wrong:

- **[Sticky threads](./read-a-thread-list.md#what-the-icons-mean)**, which moderators keep at the top, stay there, whatever order you choose. They must match your other filters, but **Last updated** doesn't hide them.
- **Older threads may be missing** even with no filters, because an administrator can limit a forum to recent threads. Select **Show older items** at the end of the list, or set **Last updated** to **Any time**.

## Undo the change

Select a label above the list to remove that filter. Selecting the label for the sort order returns to the forum's default order.

Filters last while you move through the pages of the list. Opening the forum again from the forum list clears them. They're part of the page's address, so save the address in your browser if you want to use the same filters again.

## Related

- [Narrow a search](../finding-content/narrow-a-search.md): search several forums at once
- [Find your threads and unanswered threads](../finding-content/find-your-threads.md)
- [Set a forum's default thread sort order](../../running/forums-and-content/nodes/set-a-forums-default-sort-order.md): for administrators
