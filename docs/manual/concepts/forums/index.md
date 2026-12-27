---
title: Nodes and forum types
description: What nodes are, the node types that build your board's structure, and how forum types and thread types change what members post.
type: explanation
covers:
  - concept:XF:nodes
  - concept:XF:node-types
replaces:
  - /manual/forums
  - /manual/forums/nodes-forums
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A node is one entry in your board's structure. Most nodes are forums, where members post [threads](../content/threads-and-posts.md), but a node can also be a category, a link, a page or a saved search. Together, the nodes make up the forum list, the page members use to find their way around the board. Administrators create and arrange nodes in the admin control panel, under **Forums > Nodes**.

## Node types

You choose the node type when you create the node, and you can't change it afterward.

| Node type | What it does | Use it for |
| --- | --- | --- |
| **Category** | Groups other nodes under a heading. It holds no threads itself. | Dividing the forum list into sections |
| **Forum** | Holds threads. It's the only node type members can post in. | A subject you want members to discuss |
| **Link forum** | Takes the visitor to a web address you choose | Your shop, or an important thread |
| **Page** | Shows content you write in HTML | Frequently asked questions, or a guide |
| **Search forum** | Lists threads from your forums that match criteria you set, such as a [prefix](../content/thread-prefixes.md) or a [tag](../../using/posting/tag-a-thread.md) | Every thread marked "Bug", whichever forum it's in |

A search forum doesn't hold the threads it lists. They stay in their own forums, and each visitor sees only the threads they have permission to view.

## The node tree

Nodes form a tree: any node can have other nodes inside it. The node above is the parent, and the nodes inside it are its children. A XenForo board starts with one category, "Main category", with one forum inside it, "Main forum". A larger board might look like this:

- Support (category)
  - Troubleshooting (forum)
  - Styling (forum)
    - Showcase (forum)
  - Manual (link forum)
- Community (category)
  - Introductions (forum)
  - Board rules (page)

A category at the top of the tree appears as a heading on the forum list, with its children listed under it. In the default style, nodes one level further down, such as "Showcase" here, are in a **Sub-forums** menu on their parent's row.

Two settings on each node decide its place: **Parent node**, and the [display order](../board/display-order.md) among nodes with the same parent. You can also [drag nodes into place](../../running/forums-and-content/nodes/reorder-nodes.md).

## What a node passes on to its children

Where you put a node affects more than the layout, because its children take on some of its settings:

- **Permissions.** The [permissions](../groups-and-permissions/permissions.md) you set on a node also apply to the nodes inside it, unless you set something different further down. The exception is the value [**Never**](../groups-and-permissions/permission-values.md), which nothing further down can override. Viewing is also stricter: someone who can't view a node can't view anything inside it, whatever permissions its children have. If you hide "Styling" from guests, "Showcase" is hidden from them too. [Node permissions](../groups-and-permissions/node-permissions.md) explains how the values combine.
- **Moderators.** A [moderator](../../moderating/concepts/moderators.md) you assign to a node also moderates the nodes inside it.
- **Style and navigation.** A [style](../styles-and-languages/styles.md) you force on a node, and the [navigation](../board/public-navigation.md) tab you choose for it, also apply to its children unless they have their own.

If you turn off **Display in the node list** for a node, it no longer appears in the list, but anyone with permission can still open it at its address. To keep people out, [make the forum private](../../running/members/groups-and-permissions/make-a-forum-private.md) instead.

## Forum types and thread types

Every forum also has a [forum type](./forum-types.md), which decides how it lists threads and what kinds of thread members can post in it:

- [Discussion forums](./discussion-forums.md) hold ordinary conversations, and can allow other kinds of thread too.
- [Article forums](./article-forums.md) present each thread as an article with comments.
- [Question forums](./question-forums.md) let a reply be marked as the solution.
- [Suggestion forums](./suggestion-forums.md) let members vote on ideas.

Each thread has a [thread type](./thread-types.md) of its own, such as a poll or a question. Unlike the node type, a forum's type and a thread's type can be changed later.

## Related

- [Set up forums and categories](../../running/forums-and-content/nodes/index.md): create, edit and delete each type of node
- [Read the forum list](../../using/forums/read-the-forum-list.md): what members see
- [Node & forum list options](../../reference/options/node-and-forum-list.md)
