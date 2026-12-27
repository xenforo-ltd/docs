---
title: Narrow a search
description: Filter by titles only, author, date, forum, prefix, reply count and sort order, and search profile posts or tags.
type: how-to
covers:
  - feature:XF:advanced-search
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

When a search finds too much, filters cut the list down: by title, author, date, [forum](../../concepts/forums/index.md), [prefix](../../concepts/content/thread-prefixes.md) (a label such as "Sold" before a thread's title) or number of replies to a [thread](../../concepts/content/threads-and-posts.md). They're on the full search page, which anyone who can [search the board](./search-the-board.md) can use.

## Steps

### Search threads with filters

1. Select **Search** (the magnifying glass) at the top of the page, then **Advanced search...**.
2. Select the **Search threads** tab. **Search everything** covers more kinds of content, but has only the first four filters in the table, and the order.
3. In **Keywords**, enter the words to look for. You can leave it empty if you fill in **Posted by**.
4. Set the filters you need. The table below explains each one.
5. In **Order by**, choose **Relevance** (best match first), **Date** (newest first) or **Most replies**. Some boards don't offer **Relevance**.
6. To list each thread once, instead of every matching post in it, tick **Display results as threads**.
7. Select **Search**.

| Filter | What it finds |
| --- | --- |
| **Search titles only** | Threads with your words in the title. If the board uses [tags](./browse-tags.md), it matches those too. |
| **Posted by** | Content by the members you name. With more than one name, it finds content by any of them. |
| **Newer than** | Content from the date you pick onward |
| **Older than** | Content from before the date you pick |
| **Minimum number of replies** | Threads, and posts in threads, with at least this many replies |
| **Prefixes** | Threads with any of the prefixes you select. It's there only if the board has prefixes you can see. |
| **Search in forums** | Threads in the forums you select. **Search sub-forums as well** includes the forums inside them. |

To select several prefixes or forums on a computer, hold down Ctrl (Cmd on a Mac) as you select each one.

To use these filters inside one thread, open the thread first, choose **This thread** in the search menu, then select **Advanced search...**. The form then has **Restrict search to specified thread** ticked.

### Make the keywords more exact

By default, a result has to contain all your words, in any order. In any search box, you can also:

- put words in quotation marks, such as `"garden shed"`, to find the exact phrase
- put a minus sign before a word, such as `garden -shed`, to find content with "garden" but not "shed"

### Search something other than threads

Each tab on the search page has filters for one kind of content:

- **Search profile posts**: messages on members' [profiles](../profiles/post-on-profiles.md). To search one person's profile, enter their name in **Posted on the profile of member**, as well as a keyword or a name in **Posted by**.
- **Search direct messages**: [your private messages](../direct-messages/search-direct-messages.md).
- **Search tags**: [threads and other content by tag](./browse-tags.md). It's there only if the board uses tags.

[Add-ons](../../concepts/board/add-ons.md), such as a media gallery, can have tabs too.

## Check that it worked

The results match your filters. If you get "The following members could not be found", check the names you entered. To change the filters, see [Change the order or the filters](./search-results.md#change-the-order-or-the-filters).

## Related

- [Work through search results](./search-results.md)
- [Browse a search forum](../forums/search-forums.md): a saved list of matching threads that an administrator has set up
- [Sort and filter a thread list](../forums/sort-and-filter-threads.md): narrow down one forum without searching
