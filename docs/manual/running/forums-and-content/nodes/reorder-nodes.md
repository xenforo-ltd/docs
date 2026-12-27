---
title: Reorder nodes
description: Drag nodes to change their order and which node they're inside.
type: how-to
covers:
  - acp-task:XF:reorder-nodes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The **Sort** screen lets you drag [nodes](../../../concepts/forums/index.md), such as forums and categories, into the order you want on the forum list, and move them into or out of each other. It's quicker than changing the [display order](../../../concepts/board/display-order.md) of each one. This is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- XenForo doesn't keep the old order. If you're making large changes, take a screenshot of the list first.
- Moving a node into a different parent can change who sees it, because it takes on the new parent's [permissions](../../../concepts/groups-and-permissions/node-permissions.md), except where it has its own. A forum moved out of a private category, for example, may become visible to everyone.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**.
2. Select **Sort**, next to **Add node**. The **Sort nodes** screen opens.
3. Drag a node by the icon at its left:
   - **To change its order**, drag it up or down.
   - **To put it inside another node**, drag it directly below that node, then to the right.
   - **To take it out of its parent**, drag it to the bottom of the nodes in that parent, then to the left.
4. Select **Save**. Nothing changes on the board until you do.

When you drag a node, the nodes inside it move too. On a long list, select the minus icon next to a node to hide what's inside it, and the plus icon to show it again. You can't drop anything into a node while its contents are hidden.

When you save, XenForo gives the nodes new **Display order** numbers, in steps of 100.

## Check that it worked

Open the forum list on your board. The nodes are in the new order. If you moved a node into a different parent, check that the right people can see it: [analyze a member's permissions](../../members/groups-and-permissions/analyze-permissions.md) shows the result for one person.

## Undo the change

If you haven't saved, leave the **Sort nodes** screen without selecting **Save**. If you have, open it again and drag the nodes back.

## Related

- [Edit a node](./edit-a-node.md): change one node's parent or display order
- [Create a category](./create-a-category.md): group forums under a heading
- [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md)
