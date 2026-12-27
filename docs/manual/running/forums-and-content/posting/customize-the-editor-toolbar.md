---
title: Customize the editor toolbar
description: Choose which buttons the message editor shows at each width, change their order, and group buttons into dropdown menus.
type: how-to
covers:
  - acp-task:XF:customize-the-editor-toolbar
  - acp-navigation:XF:bbCodeButtonManager
  - route:XF:admin:button-manager
replaces:
  - /manual/appearance/bbcode-button-manager
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The toolbar is the row of buttons above the [editor](../../../using/editor/index.md), the box where members write messages. You can add, remove and reorder its buttons, for example to bring forward the ones your members use most, or to add the button of a [custom BB code](./create-a-custom-bb-code.md). The change applies to everyone on the board. You need to be an administrator with the **Manage BB codes and smilies** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

XenForo has four toolbars, and picks one by the width of the editor, not of the screen:

| Toolbar | Used when the editor is |
| --- | --- |
| **Large toolbar** | 900 pixels wide or more |
| **Medium toolbar** | 575 to 899 pixels wide |
| **Small toolbar** | 420 to 574 pixels wide |
| **Extra small toolbar** | less than 420 pixels wide |

Each one is set up separately, so repeat a change on every toolbar that needs it.

### Change a toolbar

1. In the admin control panel, go to **Content > BB code > BB code button manager**.
2. Under **Editor toolbars**, select the toolbar to change. The page shows every available button at the top, then the toolbar's own buttons in four rows, one for each group on the toolbar.
3. Change the buttons:
   - **Add**: drag a button from **Available buttons and dropdown menus** into a row. Point at a button to see its name. The list keeps showing buttons you've already used, so check that the toolbar doesn't have the button yet.
   - **Move**: drag a button along its row, or into another row.
   - **Remove**: drag a button out of its row and drop it outside the rows.
4. To change how many of a group's buttons are always in view, select the tools icon at the end of its row and set **Buttons visible**. The rest are faded in the row. Members open them with the **More options...** button (three vertical dots) next to the group. **Group alignment** puts the group on the left or right of the toolbar.
5. Try the result in the preview at the bottom of the page, then select **Save**.

### Add a dropdown

A dropdown is one toolbar button that opens a menu of others. A new board has one, **List**.

1. In the **BB code button manager**, select **Add dropdown**.
2. Enter a **Command ID**: a unique name for XenForo to use, made of letters, numbers and underscores. You can't change it later.
3. Enter a **Title**, which members see when they point at the button.
4. In **Icon**, enter the name of a Font Awesome icon, such as `fa-star`. The link under the field opens a list of icons.
5. Drag buttons from **Available buttons** into **Dropdown buttons**. Buttons that open a menu of their own, such as **Font family**, aren't offered, because a dropdown can't hold another one.
6. Select **Save**.
7. Add the dropdown to each toolbar, as in [Change a toolbar](#change-a-toolbar). It's in the bottom row of the available buttons.

To change a dropdown later, select it under **Editor dropdowns** in the **BB code button manager**. To delete it, select the delete icon next to it, then select **Delete**.

## Check that it worked

On the board, start a [thread](../../../concepts/content/threads-and-posts.md) or reply to one, and look at the toolbar. Make the browser window narrower to see the other toolbars.

Some buttons appear only where they work. **Insert GIF**, for example, needs [GIPHY](./set-up-giphy.md).

## Undo the change

To take a dropdown off every toolbar, turn off the switch next to it in the **BB code button manager**. It comes back to the same places when you turn it on again.

To put a toolbar back to how XenForo supplies it:

1. Open the toolbar in the **BB code button manager**.

2. Select **Reset button configuration**.

   :::danger
   Resetting removes all your changes to this toolbar. This can't be undone.
   :::

3. Select **Reset button configuration** again to confirm.

If you use GIPHY, drag **Insert GIF** back onto the toolbar afterwards, because the supplied toolbars don't include it.

## Related

- [Format text in the editor](../../../using/editor/format-text.md): what the standard buttons do
- [Create a custom BB code](./create-a-custom-bb-code.md)
- [Set up GIPHY](./set-up-giphy.md)
- [BB code](../../../concepts/content/bb-code.md)
