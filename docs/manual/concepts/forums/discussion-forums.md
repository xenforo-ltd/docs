---
title: Discussion forums
description: The standard forum type, a list of threads with replies, and the thread types it allows.
type: explanation
covers:
  - concept:XF:discussion-forums
replaces:
  - /manual/forums/discussions
  - /manual/forums/types/available/discussions
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A discussion forum is the standard [type of forum](./forum-types.md): a list of [threads](../content/threads-and-posts.md) that members reply to, for ordinary conversation. In the admin control panel its type is called **General discussion**. It's also the only forum type that can hold a mix of [thread types](./thread-types.md), such as polls and questions alongside discussions, and an administrator decides which ones.

## Threads and replies

The forum shows a list of thread titles. Unless you [change the default sort order](../../running/forums-and-content/nodes/set-a-forums-default-sort-order.md), the thread with the latest message is at the top, so an active conversation stays near the start of the list.

Inside a discussion, posts run from oldest to newest. The first post is at the start of page one and isn't repeated on later pages. That's different from articles, questions and suggestions, where the first post is shown above the replies on every page.

## Allowed thread types

Members can always post a discussion. When you create or edit the forum under **Forums > Nodes**, **Allowed thread types** lets you add any of these:

- **Articles**, which set the first post apart from the replies
- **Polls**, which are discussions with a vote at the top
- **Questions**, where a reply can be marked as the solution

A forum you create allows only discussions until you select more. The "Main forum" that XenForo's installer creates also allows polls. Suggestions aren't in the list, because they belong only in [suggestion forums](./suggestion-forums.md).

When a forum allows more than one type, members choose a type as they write the thread. You can drag the types into the order members see them in, after **Discussion**. In the thread list, an icon marks each thread that isn't an ordinary discussion, and the **Filters** menu can show only one type.

Removing a type from **Allowed thread types** stops members from posting more threads of that type. Threads already in the forum keep theirs.

## Articles and questions in a discussion forum

An article or a question works much the same in a discussion forum as in a forum of its own. What it lacks are the list features of the dedicated forum type: a discussion forum has no **Unsolved** tab for questions, and no article previews in its thread list. If most threads would be of one type, a [question forum](./question-forums.md) or an [article forum](./article-forums.md) suits them better.

If you allow questions, **Allow answer voting in question threads** decides whether members can [vote](../content/content-voting.md) on the answers. It's on by default. **Allow answers given to votable questions to be downvoted**, under it, decides whether they can vote answers down as well as up.

## Related

- [Create a forum](../../running/forums-and-content/nodes/create-a-forum.md)
- [Use a discussion forum](../../using/forums/discussion-forums.md): what members do there
- [Add a poll](../../using/posting/add-a-poll.md)
