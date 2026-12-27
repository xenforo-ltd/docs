---
title: Create a link forum
description: Add a node that appears in the forum list but takes visitors to another URL.
type: how-to
covers:
  - acp-task:XF:create-a-link-forum
  - route:XF:admin:link-forums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A link forum looks like a forum on the forum list, but selecting it takes the visitor to an address you choose, such as your shop, your main website or an important thread. It's one type of [node](../../../concepts/forums/index.md), the entries that make up the forum list. Creating one is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**, then select **Add node**.
2. Under **Node type**, select **Link forum**, then select **Proceed...**.
3. Enter a **Title** of up to 50 characters. If the link leaves your board, say so in the title, because the forum list shows only a link icon next to it, and in the default style a **Description** appears only when someone points at the title.
4. In **Link URL**, enter the full address, including `https://`. It can be up to 150 characters long.
5. In **Parent node**, select the category or other node the link goes in.
6. Set **Display order**. Among nodes with the same parent, [lower numbers come first](../../../concepts/board/display-order.md).
7. Select **Save**.

## Check that it worked

Open the forum list on your board and select the link forum. The address you entered opens.

## Undo the change

To send visitors somewhere else, [edit the link forum](./edit-a-node.md) and change its **Link URL**. To remove it, [delete it](./delete-a-node.md). Nothing at the address it points to is affected.

## Related

- [Add or edit a navigation entry](../../appearance/navigation-and-widgets/add-a-navigation-entry.md): put a link in the tabs at the top of the board instead
- [Create a page](./create-a-page.md): show your own content on the board
- [Set node permissions](../../members/groups-and-permissions/set-node-permissions.md): choose who can see the link
