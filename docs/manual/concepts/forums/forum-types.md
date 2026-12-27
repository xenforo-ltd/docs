---
title: Forum types
description: What a forum type is, the four types (discussion, article, question and suggestion), and how the type changes how threads look and behave.
type: explanation
covers:
  - concept:XF:forum-types
replaces:
  - /manual/forums/forum-thread-types
  - /manual/forums/types
  - /manual/forums/types/available
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A forum type decides how a forum lists its [threads](../content/threads-and-posts.md), what kinds of thread ([thread types](./thread-types.md)) members can post in it, and what they can do with the replies. An administrator chooses the type when creating the forum, so it helps to know what each one is for. It applies only to forums, not to the other [types of node](./index.md), such as categories and pages.

## The four types

| Forum type | Members post | Best for |
| --- | --- | --- |
| [**General discussion**](./discussion-forums.md) | Discussions, plus any other thread types you allow | Conversation. It's the usual choice. |
| [**Article**](./article-forums.md) | Articles, which others comment on | News, guides and blogs |
| [**Question**](./question-forums.md) | Questions, which others answer | Support and advice |
| [**Suggestion**](./suggestion-forums.md) | Suggestions, which others vote on | Collecting and ranking ideas |

[Add-ons](../board/add-ons.md) can add more types.

## What the type changes

- **The thread type.** Each forum type has one default thread type, which every new thread gets unless the member can choose another. Only general discussion forums can offer a choice.
- **The button.** The button that starts a thread says **Post thread**, **Post article**, **Post question** or **Post suggestion**.
- **The thread list.** Question and suggestion forums have tabs above the list, such as **Unsolved** and **Popular**. Article forums can show previews or whole articles instead of a list of titles.
- **The forum's settings.** When you create or edit the forum, some settings appear only for its type, such as whether members can vote on answers.

The forum's other settings, such as its [prefixes](../content/thread-prefixes.md) and whether posts need approval, are the same for every type.

## Forum type or thread type

If you want a whole forum for one purpose, use the matching forum type. A support forum, for example, works best as a question forum, where members can filter the list to unsolved questions.

If questions or articles only come up occasionally, use a general discussion forum and allow those thread types in it. The threads themselves work as questions or articles, but the forum's list stays an ordinary one. Suggestions are the exception: they can be posted only in a suggestion forum.

## Changing the type later

You can [change a forum's type](../../running/forums-and-content/nodes/change-a-forums-type.md) at any time. XenForo then converts every thread whose type the new forum type doesn't allow. The posts are kept, but information that belongs to the old thread type is deleted: polls, votes, and which reply was the solution. Changing the forum back doesn't restore it. [Thread types](./thread-types.md#what-a-change-of-type-deletes) lists what each type loses.

## Related

- [Create a forum](../../running/forums-and-content/nodes/create-a-forum.md): where you choose the type
- [Nodes and forum types](./index.md): how forums fit into the board's structure
- [Move threads](../../moderating/threads/move-threads.md): moving a thread to a forum of another type can change the thread
