---
title: Nodes, forums and threads
description: Add node types, forum types and thread types from an add-on.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A board's forum list is a tree of [nodes](../../concepts/systems/nodes-and-types.md): categories, forums, search forums, pages and links. Each forum has a forum type, and each thread has a thread type, such as a question or an article. An add-on can add its own type at any of these three levels. This section is for add-on developers who want to do that, and the first decision is which level to use.

## Which one to add

| You want | Add |
| --- | --- |
| Something new in the forum list that isn't a forum, with its own page | A node type |
| A forum that lists threads differently, or takes only one kind of thread | A forum type |
| A thread with extra data, a different look or its own rules | A thread type |

Thread types and forum types often come in pairs. XenForo's own suggestions work this way: the suggestion thread type adds voting, and the suggestion forum type can sort its threads by votes and has settings for the whole forum. A thread type can also be offered in general discussion forums, next to polls and questions, so you don't always need a forum type.

A node type is the most work, because you write everything the node does: its table, its form in the admin control panel and its public page. You get its place in the tree, its permissions and its style from XenForo.

If your content is a list of items with categories of its own, it may not belong in the forum list at all. In that case, [build a category tree](../content/build-a-category-tree.md) inside your add-on.

## Guides

- [Add a node type](./add-a-node-type.md)
- [Add a forum type](./add-a-forum-type.md)
- [Add a thread type](./add-a-thread-type.md)

## Related

- [Nodes, forum types and thread types](../../concepts/systems/nodes-and-types.md): how the three fit together
- [Forum types](../../../manual/concepts/forums/forum-types.md) and [thread types](../../../manual/concepts/forums/thread-types.md): what administrators and members see
- [Content features](../content/index.md): attachments, reactions and more for your own content
