---
title: Create a smilie category
description: Group smilies into categories in the editor's smilie menu.
type: how-to
covers:
  - acp-task:XF:create-a-smilie-category
  - route:XF:admin:smilie-categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A smilie is a small picture that replaces a piece of text, such as `:)`, in a message. Smilie categories group your smilies under headings in the menu where members pick them, which helps when you've [added your own](./add-a-smilie.md) or [imported a set](./import-or-export-smilies.md). You need to be an administrator with the **Manage BB codes and smilies** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Content > Smilies**.
2. Select **Add category**.
3. Enter a **Title**. Members see it as the heading.
4. Set **Display order**, a number that decides where the category goes: [lower numbers come first](../../../concepts/board/display-order.md). Smilies without a category always come before the categories.
5. Select **Save**. The category is added to the **Smilies** page, with no smilies in it yet.
6. On the **Smilies** page, select a smilie that belongs in the category.
7. Choose the category in **Smilie category**, then select **Save**. Repeat for each smilie.

To change the order of the smilies in a category, select the three dots at the top of the **Smilies** page, then **Sort**. Drag each smilie by its handle to its place in the same category, then select **Save**.

To rename a category or change its display order, select its title on the **Smilies** page.

## Check that it worked

On the board, start writing a message and select **Smilies** on the editor's toolbar. Your category is a heading in the menu, with its smilies below it. If you don't see the **Smilies** button, select each **More options...** button (three dots) on the toolbar: on a narrow screen, some buttons move there.

A category appears there only if at least one of its smilies has **Show this smilie in the text editor** selected.

The categories are also headings on the board's **Smilies** [help page](../../../using/getting-around/help-pages.md).

## Undo the change

On the **Smilies** page, select the delete icon beside the category, then select **Delete**. Its smilies aren't deleted: they move to **Uncategorized smilies**.

## Related

- [Add a smilie](./add-a-smilie.md)
- [Import or export smilies](./import-or-export-smilies.md)
- [Insert emoji, smilies and GIFs](../../../using/editor/emoji-and-smilies.md): how members use the menu
