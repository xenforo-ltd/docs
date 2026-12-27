---
title: Thread types
description: The kinds of thread (discussion, poll, article, question, suggestion and redirect), which forum types allow which, and what a redirect left by a move is.
type: explanation
covers:
  - concept:XF:thread-types
replaces:
  - /manual/forums/thread-type-tools
  - /manual/forums/types/thread-type-tools
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A thread type decides how one [thread](../content/threads-and-posts.md) looks and what members can do with it, such as vote in a poll or mark a reply as the solution. Every thread has one. The [forum type](./forum-types.md) decides which thread types a forum accepts, so the two work together. Moderators need to know about thread types before they move a thread, because a move can change its type and delete part of it.

## The types

| Thread type | What's different about it | Where members can post it |
| --- | --- | --- |
| **Discussion** | Nothing: a first post and its replies | Discussion forums |
| **Poll** | A discussion with a poll above the posts | Discussion forums that allow it |
| **Article** | The first post is presented as an article, and replies are comments | Article forums, and discussion forums that allow it |
| **Question** | Replies are answers. Members can vote on them, and one can be the solution. | Question forums, and discussion forums that allow it |
| **Suggestion** | Members vote on the first post | Suggestion forums only |
| **Redirect** | Sends the visitor to another thread | Members can't post it. XenForo creates it. |

In a [discussion forum](./discussion-forums.md) that allows more than one type, members choose the type when they start the thread. In every other forum, the type is set for them.

## When a thread's type changes

A thread changes type when:

- Someone [adds a poll](../../using/posting/add-a-poll.md) to a discussion in a forum that allows polls, which makes it a poll thread, or deletes the poll, which makes it a discussion again.
- A moderator [changes its type](../../moderating/threads/change-thread-type.md) to another one the forum allows.
- A moderator [moves it](../../moderating/threads/move-threads.md) to a forum that doesn't allow its type. It takes the new forum's [default thread type](./forum-types.md#what-the-type-changes). A question moved to an article forum becomes an article, for example. If the new forum allows the type, the thread keeps it.
- An administrator [changes the forum's type](../../running/forums-and-content/nodes/change-a-forums-type.md), which converts the threads that no longer fit.

When a moderator moves a single thread, XenForo shows a warning if the chosen forum would change its type. The warning doesn't appear for ordinary discussions, or when moving several threads together.

## What a change of type deletes

The posts are always kept. What's lost is the information that belongs to the old type:

| Old type | What's deleted |
| --- | --- |
| Poll | The poll and its votes |
| Question | The votes on the answers, and which answer was the solution |
| Suggestion | The votes on the suggestion |
| Discussion or article | Nothing |

:::warning
This can't be undone. Changing the thread back to its old type, or moving it back, doesn't restore the poll, votes or solution.
:::

## Redirects

A redirect is a placeholder that sends people to a thread that's no longer where they'd look for it. When moderators move or [merge](../../moderating/threads/merge-threads.md) threads, they can [leave one](../../moderating/threads/thread-redirects.md) in the old place. It keeps the thread's title in the old forum's list, with a **Redirect** icon, and selecting it opens the thread in its new place.

A redirect can be permanent or can expire after a time the moderator sets. Every forum type accepts redirects, whatever thread types it allows. A redirect has no posts, so nobody can reply to it, and its type can't be changed. XenForo removes a redirect when the thread it leads to is deleted, or is moved back to the forum the redirect is in.

## Related

- [Forum types](./forum-types.md)
- [Add a poll](../../using/posting/add-a-poll.md)
- [Start a new thread](../../using/posting/start-a-thread.md)
