---
title: Control indexing of a thread
description: Choose whether search engines may list one thread in their results, whatever the forum's own setting is.
type: how-to
covers:
  - mod-action:XF:thread-search-engine-indexing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

Indexing is how a search engine such as Google stores a page so that it can appear in search results. A [thread](../../concepts/content/threads-and-posts.md) normally follows [its forum's setting](../../running/communication-and-seo/search-engines/control-search-engine-indexing-for-a-forum.md), which allows indexing unless an administrator has changed it. [Moderators](../concepts/moderators.md) with the right [permissions](../../concepts/groups-and-permissions/permissions.md) can make an exception for one thread, such as a sensitive discussion that shouldn't appear in search results.

This doesn't hide the thread on the board. Anyone who could read it still can.

## Before you start

You need two permissions in the forum: **Manage thread search engine indexing**, and **Manage (move, merge, etc.) any thread**, which lets you edit other members' threads.

## Steps

1. Open the thread, select **•••** above the posts, then select **Edit thread**.

2. Under **Allow search engine indexing**, choose one:

   - **Default**: follow the forum's setting. **(Yes)** or **(No)** after **Default** says what that means for this thread at the moment.
   - **Yes**: always allow indexing, even if the forum doesn't.
   - **No**: never allow it.

3. Select **Save**.

You can make the same choice on the [full form](../../using/posting/start-a-thread.md) when you start a thread.

**Yes** can't put a thread in search results if guests can't open it, such as one in a private forum. Search engines see only what guests see.

## Check that it worked

Open the thread and view the page's source in your browser (often **View page source** in the menu when you right-click). Search it for `noindex`. If indexing isn't allowed, you find this line:

```html
<meta name="robots" content="noindex" />
```

If indexing is allowed, the line isn't there.

Search results take longer to change, because a search engine has to visit the page again first. Google explains how to speed that up in [Block Search Indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

## Undo the change

Edit the thread again and set **Allow search engine indexing** back to **Default**.

## Related

- [Control indexing of a forum](../../running/communication-and-seo/search-engines/control-search-engine-indexing-for-a-forum.md)
- [Edit a member's thread](./edit-a-thread.md): the other settings in the same form
