---
title: Create a page
description: Add a page node with your own HTML or template syntax, optionally a PHP callback, shown in the node list.
type: how-to
covers:
  - acp-task:XF:create-a-page
  - route:XF:admin:pages
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A page is a [node](../../../concepts/forums/index.md) that shows content you write yourself, such as board rules or frequently asked questions, in the same design as the rest of your board. You write it in HTML, the language web pages are made of. Creating one is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**, then select **Add node**.

2. Under **Node type**, select **Page**, then select **Proceed...**.

3. In **URL portion**, enter the words for the end of the page's address, such as `board-rules`. Use only letters, numbers, `_` and `-`, and not only numbers. No other node can have the same one.

4. Enter a **Title** of up to 50 characters. XenForo shows it as the page's heading, so you don't need to repeat it in the content.

5. In **Parent node**, select the category or other node the page goes in, and set **Display order**. Among nodes with the same parent, [lower numbers come first](../../../concepts/board/display-order.md). To leave it off the list and link to it from somewhere else, clear **Display in the node list**.

6. In **Template HTML**, enter the content. For example:

   ```html
   <p>Welcome! Please keep to these rules:</p>
   <ul>
   	<li>Be polite.</li>
   	<li>Post in the right forum.</li>
   </ul>
   ```

   You can also use [template syntax](../../../concepts/styles-and-languages/template-syntax.md), for example to show the visitor's name.

7. Change any of the [optional settings](#optional-settings), then select **Save**.

### Optional settings

- **Log and count visits to this page** shows the date the page was published and its number of views below the content.
- **List sibling nodes** and **List child nodes** add a menu at the side of the page. Siblings are the nodes with the same parent, and children are the nodes inside the page. This suits a guide made of several pages. The menu leaves out nodes that aren't displayed in the node list.
- **PHP callback** runs a developer's PHP code each time the page is viewed, to fetch data or change the page. Enter the class and the method. Both must already be on your board, for example in an [add-on](../../../concepts/board/add-ons.md), and the method must be public and static. The developer docs have [an example](../../../../devs/guides/controllers-and-routes/add-a-public-page.md#use-a-page-node-instead).
- **Advanced mode** removes the box XenForo puts around the content, so your HTML controls the whole layout.
- **Override user style choice** shows the page in one [style](../../../concepts/styles-and-languages/styles.md) for everyone. See [Use a different style in one node](./use-a-different-style-in-a-node.md).

## Check that it worked

Open the forum list on your board and select the page. If you left it off the list, add `index.php?pages/board-rules/` to the end of your board's address, with your own **URL portion** in place of `board-rules`.

## Undo the change

[Delete the page](./delete-a-node.md). This also deletes its HTML, so copy that first if you might want it again. To hide the page and keep its content, [make it private](../../members/groups-and-permissions/make-a-forum-private.md) instead.

## Related

- [Edit a node](./edit-a-node.md): change the page later
- [Choose the board's index page](../../system/board-settings/choose-the-index-page.md): use a page as the first thing visitors see
- [Add or edit a navigation entry](../../appearance/navigation-and-widgets/add-a-navigation-entry.md): give the page its own tab
