---
title: Threads and posts
description: How a thread is made of posts, what the first post is, and how replies, pages and thread titles relate.
type: explanation
covers:
  - concept:XF:threads-and-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A thread is one conversation in a [forum](../forums/index.md). It has a title and is made of posts: the messages that members write, one after another. Almost everything members do on a board happens in threads, so this is the first idea to learn, whether you'll run the board, moderate it or only post on it.

For example, a member of a gardening board opens the "Vegetables" forum and starts a thread titled "Why are my tomatoes splitting?". Their question is the first post. Each answer from another member is a further post in the same thread.

XenForo's interface often calls posts "messages", as in the **Messages per page** option.

## The first post and replies

Starting a thread creates two things together: the thread, with its title, and its first post. Every later post is a reply. The number of replies shown in a forum's thread list leaves out the first post, so a thread with 5 posts has 4 replies.

The first post stands for the whole thread:

- Deleting the first post deletes the thread and every reply in it, whether it's a [soft deletion or a permanent one](./soft-and-permanent-deletion.md).
- [Custom thread fields](./custom-fields.md) belong to the thread. Depending on the field, its value appears in the first post or in a block above the posts.
- When a thread list is sorted by [reaction score](./reactions.md), only reactions to the first post count.

The first post is always the oldest one in the thread. If a moderator [merges threads](../../moderating/threads/merge-threads.md) or [moves posts](../../moderating/posts/move-posts.md) into a thread, and one of those posts is older than the original first post, it becomes the first post and its author becomes the thread's starter.

## Thread titles

The title belongs to the thread, not to a post, and replies have no titles of their own. A title can be up to 150 characters long. A forum can also offer [prefixes](./thread-prefixes.md), which are labels shown before the title.

The member who started a thread can [edit its title](../../using/posting/edit-your-thread.md) if their [permissions](../groups-and-permissions/permissions.md) allow it. Moderators can be allowed to edit any thread.

## Pages and post numbers

A long thread is split into pages, with 20 posts on each by default. Administrators change the number under **Setup > Options > Messages**, with **Messages per page**. The length of a page in a forum's thread list is a separate option, **Discussions per page**, under **Setup > Options > Threads, discussions and direct messages**. It's also 20 by default.

Posts are shown oldest first and numbered in the top corner: the first post is #1, the first reply is #2, and so on. The number is a position, not a permanent name. If a post is deleted, the posts after it move up by one. A link to a post still opens the right post, on whichever page it's now on.

## Differences between thread types

An ordinary conversation is a discussion. XenForo has other [thread types](../forums/thread-types.md) that change how the posts are shown. In articles, questions and suggestions, the first post stays at the top of every page, with the replies below it. In a question thread, members can also [vote](./content-voting.md) on the replies, and one can be marked as the solution.

## Who can start threads and reply

Starting a thread and replying to one are separate permissions, **Post new thread** and **Post replies**. You can set them for the whole board or for one forum. An announcements forum, for example, can let everyone reply while only staff start threads. See [Limit who can post in a forum](../../running/members/groups-and-permissions/let-only-some-groups-post.md).

## Related

- [Start a new thread](../../using/posting/start-a-thread.md)
- [Reply to a thread](../../using/posting/reply-to-a-thread.md)
- [Read a thread](../../using/forums/read-a-thread.md): the parts of a thread page
- [Visible, moderated and deleted content](./content-states.md): why some posts can be seen only by moderators
- [Thread moderation](../../moderating/threads/index.md): move, merge, lock and delete threads
