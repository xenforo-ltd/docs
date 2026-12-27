---
title: Work through search results
description: Read, re-sort and page through results, including viewing older results, and find all content by one member.
type: how-to
covers:
  - feature:XF:search-results
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

After you [search the board](./search-the-board.md), XenForo lists what it found, 20 results to a page by default. This page is for anyone who can search. It covers reading the list, changing its order and reaching older results. It also covers a shortcut that lists everything one member has posted.

## Steps

### Read the results

Each result shows a title, the start of the text or the part that matches, who wrote it, and when. A result from a [thread](../../concepts/content/threads-and-posts.md) also says which [forum](../../concepts/forums/index.md) it's in, and whether it's the thread itself or one post in it, such as **Post #12**.

1. Select a title to open the result. A post opens at its place in the thread.
2. Use the page numbers below the list to see more.

If [members you ignore](../profiles/ignore-a-member.md) wrote some of the results, those are hidden. Select **Show ignored content** below the list to see them.

### Change the order or the filters

The results page has no sort control. You change the order on the search form.

1. Select your search words in the heading of the results page. The search form opens with your choices filled in. If you searched without any words, go back in your browser instead.
2. In **Order by**, choose **Relevance** (best match first) or **Date** (newest first). The **Search threads** tab also has **Most replies**. If there's no **Order by**, the board always lists the newest first.
3. Change any [other filters](./narrow-a-search.md), then select **Search**.

### See older results

A search stops at a limit, 200 results by default. When results are in date order, you can carry on from there.

1. Go to the last page of the results.
2. Select **View older results** at the bottom of the list. XenForo runs the search again for content older than the last result.

If you see "No results found.", you had already reached the end. The button isn't there when the results fit on one page, or when they're in an order other than date. For another order, choose **Date** as the order, or [narrow the search](./narrow-a-search.md) with **Older than**.

### Find everything a member has posted

1. Open the member's [profile](../profiles/view-a-profile.md).
2. Select **Find**, then **Find all content by** followed by their name, or **Find all threads by** for only the threads they started.

The newest content comes first. To list your own, select your username (on a narrow screen, your avatar) at the top of the page, then **Your content**.

## Check that it worked

The new list is in the order you chose. If something posted in the last hour is missing, that can be because XenForo [reuses the results](../../concepts/system/search.md) when you repeat the same search within an hour (administrators and moderators always get fresh results). Change the search slightly to get a new list.

## Related

- [Find your threads and unanswered threads](./find-your-threads.md)
- [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md): for administrators
