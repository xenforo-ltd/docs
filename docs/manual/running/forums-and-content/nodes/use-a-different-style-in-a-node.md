---
title: Use a different style in one node
description: Make a category or forum always display in a chosen style, overriding the visitor's choice.
type: how-to
covers:
  - acp-task:XF:force-a-style-in-a-node
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

A [style](../../../concepts/styles-and-languages/styles.md) is the look of your board: its colors, fonts and layout. You can give one [node](../../../concepts/forums/index.md), such as a category or a forum, a style of its own, for example team colors in a forum about that team. Everyone sees it there, whatever style they've chosen for the rest of the board. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The style also applies to every node inside this one, and to the threads in them, unless a node further down has its own.

## Before you start

[Create the style](../../appearance/styles/create-a-style.md) or [install one](../../appearance/styles/import-a-style.md). If you don't want members to use it anywhere else, turn off its **Allow user selection** setting. It still works in the node. See [Let members choose a style](../../appearance/styles/let-members-choose-a-style.md).

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the node. You can do this for categories, forums, pages and search forums, but not link forums.
2. If the node is a forum, select **Advanced options** to open the part of the form that holds the setting.
3. Select **Override user style choice**, then choose the style in the menu below it.
4. Select **Save**.

## Check that it worked

Open the node on the board. It has the style you chose, and other parts of the board don't.

A category has no page of its own unless you turn on [**Create pages for categories**](../../../reference/options/node-and-forum-list.md). Without one, open a forum inside the category to see the style. The forum list itself keeps its usual style.

## Undo the change

Edit the node, clear **Override user style choice**, and select **Save**. Visitors see their own choice of style there again, or the style of the node above if that has one. [Deleting the style](../../appearance/styles/delete-a-style.md) also ends the override.

## Related

- [Set the default style](../../appearance/styles/set-the-default-style.md): for the whole board
- [Choose a style](../../../using/settings/choose-a-style.md): how members pick their own
- [Edit a node](./edit-a-node.md)
