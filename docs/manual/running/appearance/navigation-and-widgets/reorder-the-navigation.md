---
title: Reorder the navigation
description: Drag navigation tabs and their child links into a new order.
type: how-to
covers:
  - acp-task:XF:reorder-the-navigation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The **Sort navigation** screen lets you drag the tabs near the top of your board, and the links under them, into a new order. You can also move a link to a different tab. It's quicker than changing the [display order](../../../concepts/board/display-order.md) of each [navigation entry](../../../concepts/board/public-navigation.md). This is a task for an administrator with the **Manage navigation** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

XenForo doesn't keep the old order. If you're making large changes, take a screenshot of the list first.

## Steps

1. In the [admin control panel](../../../concepts/board/index.md), go to **Setup > Navigation > Public navigation**.
2. Select **Sort**, next to **Add navigation**.
3. Drag an entry by the icon at its left:
   - **To change its order**, drag it up or down.
   - **To put it under another entry**, drag it directly below that entry, then to the right.
   - **To take it out of its parent**, drag it to the bottom of the entries in that parent, then to the left.
4. Select **Save**. Nothing changes on the board until you do.

When you drag an entry, everything under it moves too.

Entries at the top level are tabs, except **Default (no selected tab)**. That one isn't shown as a tab. It holds the links that appear on pages that don't belong to any tab, so leave it at the top level.

If you move a tab under another entry, it stops being a tab, and no tab is selected on the pages where it used to be the selected tab.

## Check that it worked

Open your board. The tabs, and the links under them, are in the new order. Entries that are turned off are in the sort list but not on the board.

## Undo the change

If you haven't saved, close the **Sort navigation** screen. If you have, open it again and drag the entries back.

[Reverting an entry](./revert-a-navigation-entry.md) puts one that came with XenForo or an add-on back under its original parent, but doesn't restore its place in the order.

## Related

- [Add or edit a navigation entry](./add-a-navigation-entry.md): change one entry's parent or display order, or turn it off
- [Reorder nodes](../../forums-and-content/nodes/reorder-nodes.md): change the order of the forum list
