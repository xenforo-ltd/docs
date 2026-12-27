---
title: Edit a node
description: Change a node's title, description, parent, URL portion, navigation section, style override and whether it shows in the node list.
type: how-to
covers:
  - acp-task:XF:edit-a-node
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Edit a [node](../../../concepts/forums/index.md), such as a forum, category or page, to rename it, move it or change how it works. This is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**.
2. Select the node's title. On a long list, type part of the title in the **Filter...** box first.
3. Change the settings you want. On a forum, some settings are under **Advanced options**. [Settings that nodes share](#settings-that-nodes-share) explains the common ones.
4. Select **Save**.

### Settings that nodes share

:::warning
If a node already has a **URL portion**, changing it breaks existing links to the node, including bookmarks and search results.
:::

| Setting | What it does |
| --- | --- |
| **Title** | The name on the forum list, up to 50 characters. |
| **Description** | A short explanation. In the default style, it appears when you point at the node's title on the forum list. A top-level category shows it under the heading. You can use HTML. |
| **Parent node** | The node this one is inside. The node takes on the new parent's [permissions](../../../concepts/groups-and-permissions/node-permissions.md), except where it has its own, so check who can see it after you move it. |
| **Display order** | Its place among nodes with the same parent. [Lower numbers come first](../../../concepts/board/display-order.md). |
| **Display in the node list** | Clear it to remove the node, and everything inside it, from the forum list. People with permission can still open it at its address. |
| **URL portion** | Words to use in the address in place of the title and a number, such as `forums/support/`. Only a page must have one. Adding one to another node for the first time is safe: old addresses keep working. |
| **Navigation section** | The [tab](../../../concepts/board/public-navigation.md) that's selected while someone is in the node. Nodes inside it use the same tab unless they have their own. Link forums don't have this setting. |
| **Override user style choice** | Shows the node, and the nodes inside it, in one [style](../../../concepts/styles-and-languages/styles.md) for everyone. See [Use a different style in one node](./use-a-different-style-in-a-node.md). Link forums don't have this setting. |

The other settings depend on the type of node, such as a forum's **Minimum required tags** and **Available prompts**: see [Create a forum](./create-a-forum.md), [Create a link forum](./create-a-link-forum.md), [Create a page](./create-a-page.md) or [Create a search forum](./create-a-search-forum.md). You can't turn one type of node into another, but you can [change a forum's type](./change-a-forums-type.md), for example from general discussion to question.

## Check that it worked

Open the forum list on your board and find the node. If you moved it, look under its new parent.

## Undo the change

XenForo doesn't keep the old values. Edit the node again and put them back. Restoring the old **URL portion** makes old links work again, but breaks links that use the newer one.

## Related

- [Reorder nodes](./reorder-nodes.md): move several nodes at once
- [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md): permissions are on their own page, not on this form
- [Delete a node](./delete-a-node.md)
