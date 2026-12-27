---
title: Similar threads
description: How Enhanced Search finds threads on the same subject, and the two places it shows them.
type: explanation
covers:
  - concept:XFES:similar-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Similar threads are existing [threads](../../../concepts/content/threads-and-posts.md) on the same subject as the one someone is reading or about to start. [XenForo Enhanced Search](../index.md), an official add-on, finds them by comparing words. Members use them to find more to read and to avoid asking a question that already has an answer. Administrators choose where they appear.

## Where similar threads appear

Similar threads appear in two places. Both are on by default while Enhanced Search is on, and you can turn each one off separately.

- **While someone types the title of a new thread.** Up to five suggestions appear under the title, with a heading such as "Has this question already been asked?" You can [leave out forums](./exclude-forums-from-similar-threads.md) where suggestions would get in the way.
- **While someone reads a thread.** A block headed **Similar threads** lists up to five others. It's a [widget](../../../concepts/board/widgets.md), a block of content you can place around the board. The add-on puts it below the reply box, and you can move it to the sidebar or elsewhere on the thread page.

## How threads are matched

Enhanced Search looks for threads that share words with the current one. It compares each thread's title and first post, and doesn't look at the replies. For a new thread, it has only the title that the member has typed so far, which it compares with the titles and first posts of existing threads.

Three things affect which threads are chosen:

- **Rare words don't count.** A word is ignored unless it's in at least three items in the [search index](../tuning/elasticsearch-index.md), the copy of the board's text that searches use. A board with little content may therefore show no similar threads at all.
- **The same forum counts for more.** Each match gets a score for how well it fits, and by default the score of a thread in the same [forum](../../../concepts/forums/index.md) is multiplied by 1.5. You can change this number.
- **Newer threads count for more**, as long as the board is set to [favor newer content](../tuning/favor-newer-content.md) in searches.

Everyone sees only the threads they have [permission](../../../concepts/groups-and-permissions/permissions.md) to read. Threads by members they [ignore](../../../using/profiles/ignore-a-member.md) are left out, and so are threads that are deleted or waiting for approval.

## How up to date the lists are

Suggestions for a new thread come from a fresh search each time.

The widget works from a stored list, or cache, so that XenForo doesn't have to search each time someone opens a thread. XenForo makes a thread's list the first time a person opens the thread, and again after its title or first post is edited. Once a list is more than 14 days old, the next visit marks it for an update, which a [cron entry](../../../concepts/system/cron-entries.md) (a scheduled task) does within about an hour.

This means that a thread posted today can take two weeks or more to appear beside an older one. An administrator can clear all the stored lists to have them made again.

## Guides for similar threads

For administrators:

- [Configure similar threads](./configure-similar-threads.md): turn each part on or off, change how many threads appear, and clear the stored lists
- [Turn off similar threads in some forums](./exclude-forums-from-similar-threads.md)

For members:

- [Check similar threads before posting](./check-similar-threads-before-posting.md)

## Related

- [XenForo Enhanced Search](../index.md): what else the add-on changes, and what it needs
- [Build the Elasticsearch index](../setup/build-the-search-index.md): needed before similar threads can include your existing content
- [Turn on search suggestions](../tuning/turn-on-search-suggestions.md): a separate feature, for the search box
