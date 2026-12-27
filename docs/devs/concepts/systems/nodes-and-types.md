---
title: Nodes, forum types and thread types
description: How the node tree is stored, what each kind of node adds to it, and how type handlers change what a forum or thread does.
type: explanation
covers:
  - concept:XF:nodes-and-types
replaces:
  - /devs/advanced-concepts/thread-and-forum-types
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A [node](../../../manual/concepts/forums/index.md) is one entry in a board's structure, such as a category or a forum. Every node has a node type, a forum also has a [forum type](../../../manual/concepts/forums/forum-types.md), and each thread in it has a [thread type](../../../manual/concepts/forums/thread-types.md). These three "types" are separate systems that change different things. As an add-on developer, you need to know which one fits your idea before you write any code, because each has its own classes and its own limits.

## Which type changes what

| Type | What it decides | Example |
| --- | --- | --- |
| Node type | What an entry in the tree is, with its own table and page | A page, a link, a forum |
| Forum type | How a forum lists threads, and which thread types it accepts | A question forum |
| Thread type | How one thread looks and behaves, and the extra data it keeps | A poll, a question |

If people post threads in it, you want a forum type or a thread type, not a node type. A forum type adds to what a forum already does. A new node type starts with nothing: you write its table, its pages and its forms.

## Two entities for one node

Every node has a row in `xf_node`, the `XF:Node` [entity](../data/entities-finders-repositories.md). It holds what all nodes have in common: the title, the parent, the display order, the [style](../../../manual/concepts/styles-and-languages/styles.md) and the node type. What's particular to the type is in a second table. For a forum, that's `xf_forum`, the `XF:Forum` entity, with its counts and posting settings.

Both rows have the same `node_id`, and you can go from one to the other:

```php
$forum = $node->Data;
$node = $forum->Node;
```

The second entity extends `XF\Entity\AbstractNode`. This class gives it `canView()`, which checks the visitor's [permission](./permissions.md) to view the node. The second entity itself decides how the node appears in the node list.

A node type is a row in `xf_node_type` that connects the parts: the entity, the permission group, and the [route](../architecture/routing.md) prefixes for its public page and its form in the admin control panel. XenForo has five: `Category`, `Forum`, `LinkForum`, `Page` and `SearchForum`. You can't change a node's type after you create it, because its data is in a table for that type.

## The node tree

Each node knows its parent, which is enough to describe the tree but slow to query. To find everything inside a category, you'd need one query for each level. So each node also has two numbers, `lft` and `rgt`, in an arrangement called a nested set. Everything inside a node has numbers between that node's two:

| Node | `lft` | `rgt` |
| --- | --- | --- |
| Support | 1 | 6 |
| Support > Troubleshooting | 2 | 3 |
| Support > Styling | 4 | 5 |
| Community | 7 | 8 |

One query for `lft` between 1 and 6 finds everything inside Support, and ordering by `lft` gives the order of the forum list.

XenForo calculates these numbers, along with each node's depth, breadcrumbs, and inherited style and navigation. A [behavior](../data/entity-behaviors.md) on `XF:Node` rebuilds them when you save a node, so never write them yourself. A new or moved node also queues a [job](../data/job-queue.md) that rebuilds permissions, because nodes [inherit permissions](./permissions.md) from their parents.

To read the tree, use `XF\Repository\NodeRepository`. Its `getNodeList()` method returns the nodes the visitor can view, with their type's data loaded and without the nodes that are hidden from the node list, and `createNodeTree()` arranges them as a tree you can loop through. `getFullNodeList()` ignores permissions, so it suits the admin control panel but not a public page.

## Type handlers

Forum types and thread types work in the same way. Each has an ID, and a handler class that extends `XF\ForumType\AbstractHandler` or `XF\ThreadType\AbstractHandler`. The forum stores its type's ID in `forum_type_id`, and the thread in `discussion_type`. XenForo asks the handler whenever the answer could depend on the type:

```php
$forum->TypeHandler->getDefaultThreadType($forum);
$thread->TypeHandler->getThreadViewAndTemplate($thread);
```

The base classes answer most questions as an ordinary discussion would. A handler overrides only what's different. Other add-ons can [extend a handler](../architecture/class-extensions.md) like any other class.

When you want to know something about a thread, ask its handler rather than comparing `discussion_type`. A comparison with `question` misses an add-on's type that works in a similar way.

## Data that belongs to a type

A type often needs settings or data of its own. Neither needs a new column. A forum keeps its type's settings in `type_config`, and a thread keeps its type's data in `type_data`. Both are JSON columns, and the handler defines the names, the types of value and the defaults. A question thread's data looks like this:

```json
{
  "solution_post_id": 512,
  "solution_user_id": 38,
  "allow_question_actions": "yes"
}
```

You can't search or sort by these values efficiently. If your type needs that, or a list of records such as votes, use a table of your own. The thread handler has methods that run when a thread is saved, deleted, merged, hidden or changed to another type, so you can keep that table correct.

## Which thread types a forum allows

A forum type names one default thread type and any others it allows. In a question forum, everything is a question. A discussion forum has `discussion` as the default, and an administrator chooses which others to allow in it. `redirect`, the type XenForo uses for a moved thread's old location, is allowed everywhere.

The choice in a discussion forum is limited to articles, polls and questions. An add-on's thread type isn't added to that list automatically. Either write a forum type for it, or extend `getPossibleCreatableThreadTypes()` in `XF\ForumType\DiscussionHandler`.

A thread's type can change without anyone asking for it. This happens when a thread moves to a forum that doesn't allow its type, or when an administrator [changes the type of the forum](../../../manual/running/forums-and-content/nodes/change-a-forums-type.md) to one that doesn't allow it. The thread gets the forum's default type, and its `type_data` is replaced. The old type's handler gets a call to `onThreadLeaveType()`, which is the place to delete what your add-on stored.

## When the add-on is disabled or uninstalled

Forum types and thread types record the add-on they belong to. While it's disabled, its forums and threads behave as ordinary discussions. The stored type doesn't change, so everything returns when the add-on is enabled.

Node types don't record an add-on. Disabling yours leaves the node type and its nodes on the board, but without the routes to their pages and forms.

Uninstalling an add-on doesn't remove its node types, forum types or thread types, or the content that uses them. Your [Setup class](../../guides/add-ons/write-a-setup-class.md) has to do it.

## Related

- [Add a node type](../../guides/nodes-and-forums/add-a-node-type.md)
- [Add a forum type](../../guides/nodes-and-forums/add-a-forum-type.md)
- [Add a thread type](../../guides/nodes-and-forums/add-a-thread-type.md)
- [Forum types](../../../manual/concepts/forums/forum-types.md): what each one looks like to members
- [Thread types](../../../manual/concepts/forums/thread-types.md): what's lost when a thread's type changes
