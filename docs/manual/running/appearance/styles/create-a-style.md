---
title: Create a style
description: Add a style to your board, usually as a child of an existing one so it inherits everything you don't change.
type: how-to
covers:
  - acp-task:XF:create-a-style
  - acp-navigation:XF:styles
  - route:XF:admin:styles
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

A [style](../../../concepts/styles-and-languages/styles.md) is a complete look for your [board](../../../concepts/board/index.md): its colors, fonts, images and page layout. Create one to change the look without touching the style your members use, or to offer them a choice. The new style starts out identical to its [parent style](../../../concepts/styles-and-languages/style-inheritance.md), and you change only what should be different. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

To add a style that someone else made, [install it](./import-a-style.md) instead.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Styles & templates > Styles**.
2. Select **Add style**.
3. Enter a **Title** of up to 50 characters. Members see it if they can choose the style. The **Description** is optional, and only appears in the admin control panel.
4. In **Parent style**, choose the style to start from. **Default style** is the usual choice, because the new style then has your logo and any other changes you've made there. With **(No parent)**, which is selected at first, it starts from XenForo's original look.
5. Leave **Asset locations** empty, unless the style has its own folder of [images or other files](./set-a-styles-asset-locations.md).
6. Leave **Enable variations** selected to have a [light and a dark version](../../../concepts/styles-and-languages/style-variations.md) of the style. Clear it if the style should have only one.
7. Clear **Allow user selection** if you want to work on the style in private. Only administrators can then choose it. If you leave it selected, visitors can choose the style as soon as you save.
8. Select **Save**. XenForo may show its progress while it prepares the style's templates.

## Check that it worked

The style is in the list, indented under its parent. To see it on your board, open any page, select the name of the style you're using at the bottom of the page, then choose the new one. An asterisk marks a style that only administrators can choose. It looks the same as its parent until you change it.

## Undo the change

[Delete the style](./delete-a-style.md). Its own changes go with it, and its parent isn't affected.

## Change the style

Everything about a style starts from its row in the list at **Appearance > Styles & templates > Styles**. On a narrow screen, some of these are in the menu behind the three dots.

- **The title** opens the settings you filled in above, so you can change them at any time.
- **Style properties** has the style's [colors, fonts, sizes and logo](./customize-style-properties.md). Start here.
- **Templates** has the [code its pages are built from](./templates/edit-a-template.md).
- **The three dots** open a menu to [export the style](./export-a-style.md) or [see what it has customized](./see-what-a-style-has-customized.md).
- **The switch and the round button** beside the title set whether [members can choose the style](./let-members-choose-a-style.md) and which style is [the default](./set-the-default-style.md).

## Related

- [Change your style's colors](./change-the-colors.md)
- [Add custom CSS to a style](./add-custom-css.md)
- [Use a different style in one node](../../forums-and-content/nodes/use-a-different-style-in-a-node.md): give one forum or category its own look
