---
title: Control indexing of a forum
description: Choose whether search engines may list all of a forum's threads in their results, none, or only those that meet your rules.
type: how-to
covers:
  - acp-task:XF:control-search-engine-indexing-for-a-forum
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Indexing is how a search engine such as Google stores a page so that it can appear in search results. By default, search engines may index every [thread](../../../concepts/content/threads-and-posts.md) that guests can view. For each [forum](../../../concepts/forums/index.md), you can ask them to leave out all its threads, or only some, such as those with no replies. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

This doesn't hide anything on the [board](../../../concepts/board/index.md). Anyone who could read the forum still can. To stop that, [make the forum private](../../members/groups-and-permissions/make-a-forum-private.md) instead.

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the forum.

2. Select **Advanced options** to open that part of the form.

3. Under **Allow search engine indexing**, choose one:

   - **Index all threads**: the default.
   - **Do not index any threads**: leaves out the threads, and the forum's own page.
   - **Index threads based on criteria**: more settings appear below it.

4. If you chose criteria, select what a thread needs under **Search engine index criteria**. A thread must meet every one you select:

   | Criterion | Counts |
   | --- | --- |
   | **Thread was posted no more than X days ago** | The age of the thread |
   | **Thread was replied to no more than X days ago** | Time since the latest post |
   | **Thread has at least X replies** | Posts after the first |
   | **Thread has at least X reaction score** | The [reaction](../../../concepts/content/reactions.md) score of the first post |
   | **Thread has at least X words in the first post** | Words in the first post |

5. If you chose criteria, you can also select, under **Search engine index exceptions**, any kind of thread to index even if it doesn't meet them: [sticky threads](../../../moderating/threads/stick-a-thread.md), [articles](../../../concepts/forums/article-forums.md), [solved questions](../../../concepts/forums/question-forums.md), or threads started by a staff member. Leave **Thread was posted by a member of user group** clear: in XenForo 2.3 it doesn't match any threads.

6. Select **Save**.

XenForo checks the criteria each time a page is opened, so a thread's status can change as it gets replies or gets older. The settings apply only to this forum, not to the forums inside it.

A moderator can [override the setting for one thread](../../../moderating/threads/search-engine-indexing.md), and the forum's setting then doesn't affect it.

## Check that it worked

Open a thread that should be left out, while logged out. In your browser, view the page's source (often **View page source** in the menu when you right-click) and search it for `noindex`. You should find this line:

```html
<meta name="robots" content="noindex" />
```

Threads that may be indexed don't have it. XenForo also takes the left-out threads off the [sitemap](./set-up-the-xml-sitemap.md) the next time it's built.

A page that's already in search results stays there until the search engine visits it again and finds the tag. Google explains how to speed that up in [Block Search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

## Undo the change

Set **Allow search engine indexing** back to **Index all threads**. Threads return to search results only after search engines visit them again.

## Related

- [Control indexing of a thread](../../../moderating/threads/search-engine-indexing.md)
- [Make a forum private](../../members/groups-and-permissions/make-a-forum-private.md)
- [Set up the XML sitemap](./set-up-the-xml-sitemap.md)
