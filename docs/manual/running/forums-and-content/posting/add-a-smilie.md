---
title: Add a smilie
description: Replace typed text such as :) with an emoji or an image of your own, and edit, reorder or delete the smilies you have.
type: how-to
covers:
  - acp-task:XF:add-a-smilie
  - acp-navigation:XF:smilies
  - route:XF:admin:smilies
replaces:
  - /manual/content/smilies
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A smilie is a small picture that XenForo shows in place of typed text: for example, `:)` becomes a smiling face. Members can type the text or [pick the smilie in the editor](../../../using/editor/emoji-and-smilies.md). Add one to give your board an image of its own, or a shortcut for an emoji. You need to be an administrator with the **Manage BB codes and smilies** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

If you're using your own image, make it the size it should appear in a message. You can also make a second copy at twice the width and height, which looks sharper on high-resolution screens such as most phones have. Images can be GIF, JPEG, PNG, SVG or WebP files.

## Steps

New boards already have a set of smilies, which you can change in the same way as your own.

### Add the smilie

1. In the admin control panel, go to **Content > Smilies**, then select **Add smilie**.

2. Enter a **Title**, such as `Party`. Members see it when they point at the smilie.

3. In **Text to replace**, enter the text that becomes the smilie, such as `:party:`. For more than one, put each on its own line. XenForo replaces the text wherever it appears in a message, even inside a word, except in code. It also treats capital letters as different. Choose something nobody would type by accident. Two smilies can't share the same text.

4. Choose the picture, using one or both of these:
   - **Emoji replacement**: enter an emoji, or its short name, such as `:tada:`.
   - **Image replacement URL**: select the upload button at the end of the field and choose your image, or enter the image's address. If you made a larger copy, add it in **2x image replacement URL**. Give the two files different names, because an upload replaces an earlier one with the same name.

   If you use both, members see the image. The emoji is used where smilie images aren't supported, such as in emails.

   **Sprite mode** is for one image file that holds many smilies: you enter the size and position of this one within it. Leave it off for an ordinary image.

5. If you have [smilie categories](./create-a-smilie-category.md), choose one in **Smilie category**.

6. Set the [**Display order**](../../../concepts/board/display-order.md). Lower numbers come first in the category.

7. To keep the smilie out of the editor's menu, clear **Show this smilie in the text editor**. Typing its text still works.

8. Select **Save**.

### Edit, reorder or delete smilies

- To edit a smilie, select it in the **Smilies** list, make your changes and select **Save**.
- To reorder smilies, select the button with three dots at the top of the list, then **Sort**. Drag the smilies into order and select **Save**.
- To delete a smilie, see [Undo the change](#undo-the-change).

## Check that it worked

On the board, start a post and open the **Smilies** menu, the smiling face on the editor's toolbar. In a narrow editor, the button may be behind one of the buttons with three vertical dots. Select your smilie, then preview the post. If you cleared **Show this smilie in the text editor**, type the smilie's text instead.

Messages already on the board change too, wherever they contain the text.

## Undo the change

In the **Smilies** list, select the delete icon next to the smilie, then select **Delete**. Messages that used it show the typed text again. To bring a deleted smilie back, add it again with the same text.

## Related

- [Import or export smilies](./import-or-export-smilies.md): add many at once
- [Create a smilie category](./create-a-smilie-category.md)
- [Set up GIPHY](./set-up-giphy.md): let members add animated GIFs
