---
title: Create a category
description: Add a category node to group forums together on the forum list.
type: how-to
covers:
  - acp-task:XF:create-a-category
  - acp-navigation:XF:nodes
  - route:XF:admin:categories
  - route:XF:admin:nodes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A category is a heading on the forum list that groups other nodes, such as a "Support" category with several forums in it. A [node](../../../concepts/forums/index.md) is any entry in your board's structure, and a category is the type that holds other nodes but no threads of its own. Creating one is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**. This page lists every node on the board.
2. Select **Add node**.
3. Under **Node type**, select **Category**, then select **Proceed...**. You can't change the node type later.
4. Enter a **Title** of up to 50 characters. It's the heading members see.
5. If you want, enter a **Description**. On a top-level category, it appears under the heading.
6. In **Parent node**, leave **(none)** to put the category at the top level of the forum list, or select a node to put it inside.
7. Set **Display order**. Among nodes with the same parent, [lower numbers come first](../../../concepts/board/display-order.md).
8. Leave the other settings as they are, then select **Save**. [Edit a node](./edit-a-node.md) explains them.

The category is empty. To put something in it, [create a forum](./create-a-forum.md) with the category as its **Parent node**, or [drag existing nodes into it](./reorder-nodes.md).

### Give categories their own pages

By default, selecting the heading of a top-level category goes to its place on the forum list. To open a page that shows only what's in the category, turn on **Create pages for categories** at **Setup > Options > Node & forum list**. This applies to all categories, and needs the **Manage options** admin permission. A category inside another node always has its own page.

The category's **URL portion** setting, which chooses the words in its address, matters only when it has a page.

## Check that it worked

Open the forum list on your board. A top-level category's title appears as a heading, with nothing under it until you add nodes. If you put the category inside another node, look under that node instead. In the default style, a node two or more levels down is in a **Sub-forums** menu on its parent's row.

## Undo the change

[Delete the category](./delete-a-node.md). If it has nodes inside it, leave **Attach this node's children to its parent** selected when XenForo asks, or they're deleted too.

## Related

- [Create a forum](./create-a-forum.md)
- [Reorder nodes](./reorder-nodes.md)
- [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md): permissions set on a category also apply to the forums in it
- [Node & forum list options](../../../reference/options/node-and-forum-list.md)
