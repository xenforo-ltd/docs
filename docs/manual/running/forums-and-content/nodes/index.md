---
title: Set up forums and categories
description: Create, edit, reorder and delete the forums, categories, pages and links in the forum list.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Your board's forum list is built from [nodes](../../../concepts/forums/index.md): forums, the categories that group them, and links, pages and saved searches that sit beside them. These pages are for administrators who add nodes, arrange them and choose how each forum works. They're all managed under **Forums > Nodes** in the [admin control panel](../../system/admin-control-panel/index.md), which needs the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Plan the structure

A common layout has a few categories at the top level, with forums inside them. XenForo's installer creates one of each, "Main category" and "Main forum", which you can rename and build on.

You don't have to plan everything now. You can add a forum when a subject needs one, and a [moderator](../../../moderating/concepts/moderators.md) can [move threads](../../../moderating/threads/move-threads.md) into it.

What you set on a node can also apply to the nodes inside it. That includes its [permissions](../../../concepts/groups-and-permissions/node-permissions.md), its moderators and its [style](../../../concepts/styles-and-languages/styles.md), so it helps to group forums that should share the same rules.

## Add to the forum list

- [Create a category](./create-a-category.md): a heading that groups other nodes
- [Create a forum](./create-a-forum.md): a place for members to post
- [Create a link forum](./create-a-link-forum.md): an entry that opens another address
- [Create a page](./create-a-page.md): your own content, such as board rules
- [Create a search forum](./create-a-search-forum.md): a list of threads from several forums that match criteria you choose

## Change the forum list

- [Edit a node](./edit-a-node.md)
- [Reorder nodes](./reorder-nodes.md)
- [Delete a node](./delete-a-node.md)
- [Use a different style in one node](./use-a-different-style-in-a-node.md)

## Choose how a forum works

Each forum has a [forum type](../../../concepts/forums/forum-types.md), which decides what members post in it and how its threads are listed. These pages change a forum's type and its other behavior.

- [Change a forum's type](./change-a-forums-type.md): for example, from general discussion to question
- [Set a forum's default thread sort order](./set-a-forums-default-sort-order.md)
- [Require approval for posts in a forum](./require-approval-in-a-forum.md)
- [Feature new threads automatically](./feature-new-threads-automatically.md)
- [Convert reactions to votes](./convert-reactions-to-votes.md): for suggestion forums
- [Import an RSS feed into a forum](./import-an-rss-feed.md)

## Choose who can use a forum

- [Make a forum private](../../members/groups-and-permissions/make-a-forum-private.md)
- [Limit who can post in a forum](../../members/groups-and-permissions/let-only-some-groups-post.md)
- [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md)
- [Add a forum moderator](../../members/staff/add-a-forum-moderator.md)

## Related

- [Nodes and forum types](../../../concepts/forums/index.md): what each type of node does
- [Set up thread fields, prefixes and tags](../threads/index.md)
- [Read the forum list](../../../using/forums/read-the-forum-list.md): what members see
