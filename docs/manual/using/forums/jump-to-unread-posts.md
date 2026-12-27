---
title: Jump to unread and latest posts
description: Open a thread at the first unread or newest post.
type: how-to
covers:
  - feature:XF:unread-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

XenForo remembers which posts you've read, so you can open a [thread](../../concepts/content/threads-and-posts.md) where you left off instead of paging through it from the start. You can also go straight to its newest post. XenForo tracks what you've read only while you're logged in, so the unread features need an account. Guests (visitors who aren't logged in) can still open the latest post.

## Steps

### Open the first unread post

1. In a [thread list](./read-a-thread-list.md), find a thread with a bold title. Bold means it has posts you haven't read.
2. Select the title. The thread opens at the first unread post.

If you're already in the thread, select **Jump to new** above the posts. The button appears only when the thread has unread posts.

XenForo keeps its record of what you've read for 30 days, unless your board's administrator has changed that. If it has no record of you reading a thread, selecting the title opens the thread at the beginning, even if you read part of it long ago. **Jump to new** then takes you to the first post made within those 30 days.

### Open the latest post

- **From a thread list**, select the date of the latest message, at the right of the thread's row. On a narrow screen, it's below the title, after the number of replies.
- **From the [forum list](./read-the-forum-list.md)**, select the thread title in a forum's entry. It's the thread with that forum's latest post. If you have unread posts in it, it opens at the first of those instead.

### Start from the first post

In a thread list, select the date the thread was started, next to its author's name below the title. On a narrow screen, that date is hidden: open the thread, then select the date below its title.

## Check that it worked

Posts you hadn't read have a **New** label at the top. Once you've viewed the last page of the thread, its title is no longer bold in the thread list.

## Related

- [Mark forums as read](./mark-forums-read.md): clear the bold titles without opening each thread
- [Use the What's new area](../finding-content/whats-new.md): list unread threads from every forum
- [Read a thread list](./read-a-thread-list.md)
