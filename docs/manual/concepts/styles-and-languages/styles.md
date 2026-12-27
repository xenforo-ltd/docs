---
title: Styles
description: What a style contains (templates, style properties and assets), and how XenForo decides which style each visitor sees.
type: explanation
covers:
  - concept:XF:styles
replaces:
  - /manual/appearance/styles
  - /manual/appearance/theming/styles
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A style is a complete look for your [board](../board/index.md): its colors, fonts, images and page layout. Other software calls this a theme or skin. Administrators create and change styles, and members can pick one if you offer more than one. Changing a style never changes your board's content. The board's wording comes mostly from the [language](./languages.md).

A new board has one style, called **Default style**. You can change it, or add more styles beside it.

## What a style contains

- **[Style properties](./style-properties.md)**: settings such as a color, a font size or the logo. You change them with form fields, without writing code.
- **[Templates](./templates.md)**: the HTML and CSS that pages are built from. You edit them as code.
- **Assets**: images and other files that the style uses. Its **Asset locations** setting says where they're stored. See [Set a style's asset locations](../../running/appearance/styles/set-a-styles-asset-locations.md).

A style stores only what has been changed in it. Everything else comes from its parent style or from XenForo's own originals, as [Parent and child styles](./style-inheritance.md) explains. That's why a style you've only recolored still gets the rest of its look from XenForo.

One style can also hold a light and a dark version of its colors. See [Style variations](./style-variations.md).

## Which style a visitor sees

For each page, XenForo uses the first of these that applies:

1. **The style set on the node.** A [node](../forums/index.md) is an item in your forum list, such as a forum, a category or a page. If you select **Override user style choice** on one, everyone sees it and everything inside it in the style you choose there, whatever style they picked for themselves. A node further down can have its own override. See [Use a different style in one node](../../running/forums-and-content/nodes/use-a-different-style-in-a-node.md).
2. **The style the visitor chose**, if it's still available to them.
3. **The default style**, which you choose (see [Set the default style](../../running/appearance/styles/set-the-default-style.md)). It doesn't have to be the one named **Default style**.

For example, a board could use a red style in its "Match day" category and leave the rest of the board to each member's choice.

## Who can choose a style

Each style has an **Allow user selection** setting. Visitors can choose from the styles that have it on, and see the choice only when there's more than one. Administrators can also choose the styles that have it off, which lets you prepare a style before anyone else can select it.

The default style always allows user selection, and it can't be deleted while it's the default.

Members make their choice in their preferences or at the bottom of any page. Guests can choose too, and their choice is kept in a browser cookie. See [Choose a style](../../using/settings/choose-a-style.md).

## Emails and the admin control panel

- **Emails** all use one style, set by the **Default email style** option, in **Setup > Options > Appearance**. Unless you change it, that's your default style.
- **The admin control panel** always has XenForo's original look, whichever style the board uses. Each administrator can choose light or dark for it, as [Style variations](./style-variations.md#emails-and-the-admin-control-panel) explains. If a mistake in a style breaks your board's pages, you can still go there to fix it.

## Where to manage styles

Styles are at **Appearance > Styles & templates > Styles** in the admin control panel. You need the **Manage styles, style properties, and templates** permission, which is set for each [administrator](../groups-and-permissions/administrators.md). Select a style's title in the list to change its **Parent style**, **Asset locations** and **Allow user selection** settings.

## Related

- [Create a style](../../running/appearance/styles/create-a-style.md)
- [Install a style](../../running/appearance/styles/import-a-style.md): add a style that someone else made
- [Set the default style](../../running/appearance/styles/set-the-default-style.md)
- [Let members choose a style](../../running/appearance/styles/let-members-choose-a-style.md)
- [Use a different style in one node](../../running/forums-and-content/nodes/use-a-different-style-in-a-node.md)
