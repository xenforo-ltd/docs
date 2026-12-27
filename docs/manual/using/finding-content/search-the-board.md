---
title: Search the board
description: Search from the search menu or full search page, limited to the current thread or forum or across everything.
type: how-to
covers:
  - feature:XF:search
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Search finds [threads and posts](../../concepts/content/threads-and-posts.md) by the words in them. It also covers messages on members' profiles, your own [direct messages](../direct-messages/index.md), and content from [add-ons](../../concepts/board/add-ons.md) such as a media gallery. You can search the whole board, or only the [forum](../../concepts/forums/index.md) or thread you're reading.

You need the **Search** [permission](../../concepts/groups-and-permissions/permissions.md). On a new board, members have it and guests (visitors who aren't logged in) don't.

## Steps

### Search from any page

1. Select **Search**, the magnifying glass at the top right of the page. On a narrow screen, only the icon is shown. If it isn't there, you don't have permission to search, or search is turned off.
2. Enter one or more words. Results contain all of them.
3. To search only part of the board, choose where from the list beside the box. The table after these steps explains each choice.
4. To match only the titles of threads and other content, tick **Search titles only**. Leave it clear when you search in **This thread**, because replies don't have titles.
5. To find content by one member, enter their name in **By:**. You can do this without entering any words.
6. Select **Search**.

The list beside the box is there when you're in a forum, a thread or your direct messages. Add-ons can put it on their own pages, with their own choices.

| Choice | What it searches |
| --- | --- |
| **Everywhere** | Everything you're allowed to see. This is what you get if you don't choose. |
| **Threads** | Threads and posts in every forum |
| **This category** or **This forum** | Threads and posts in the category or forum you're in, and any forums inside it |
| **This thread** | Posts in the thread you're reading |
| **Direct messages** or **This direct message** | All your direct messages, or the one you're reading |

Some boards [suggest matching content](../../official-add-ons/enhanced-search/tuning/use-search-suggestions.md) as you type. Select a suggestion to go straight to it.

### Use the full search page

The full search page has more filters, such as dates and forums. To open it, select **Search** at the top of the page, then **Advanced search...**. Anything you've already entered is carried over. [Narrow a search](./narrow-a-search.md) explains each filter.

### If the search doesn't work

| Message | What to do |
| --- | --- |
| "Please specify a search query or the name of a member." | Enter a word or a member's name. The other filters aren't enough on their own. |
| "The search could not be completed because the search keywords were too short, too long, or too common." | Use a longer or less common word. By default, words with fewer than three letters are ignored. |
| "The following words were not included in your search because they are too short, too long, or too common" | Nothing, if the results are useful. XenForo searched for your other words. |
| "No results found." | Check the spelling, use fewer words, or search **Everywhere**. |

## Check that it worked

A page headed **Search results for query:** and your words lists what was found. If you searched only by member, the heading is **Search results**.

## Related

- [Work through search results](./search-results.md)
- [Narrow a search](./narrow-a-search.md)
- [Browse and search tags](./browse-tags.md): find threads by keyword
- [Search direct messages](../direct-messages/search-direct-messages.md)
- [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md): for administrators
