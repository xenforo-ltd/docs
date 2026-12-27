---
title: Change how the board looks
description: Change the logo, colors, style properties and CSS, and create, install or export styles.
type: explanation
covers: []
replaces:
  - /manual/appearance
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A [style](../../../concepts/styles-and-languages/styles.md) decides what your [board](../../../concepts/board/index.md) looks like: its colors, fonts, logo and page layout. These pages are for administrators who want to change a style, add another one or choose who uses which. Changing a style never changes your board's content.

Styles are under **Appearance > Styles & templates** in the [admin control panel](../../system/admin-control-panel/index.md). You need the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Where to start

A new board has one style, called **Default style**. To add your logo and colors, you can change it directly, and your changes survive a XenForo upgrade.

You can also [create a style](./create-a-style.md) based on it, called a child style, and make your changes there. You then keep an unchanged style to compare with, and you can work out of sight until the new one is ready. [Parent and child styles](../../../concepts/styles-and-languages/style-inheritance.md) explains how the two relate.

## Change a style without code

These change a style's [style properties](../../../concepts/styles-and-languages/style-properties.md): settings such as a color or a font size, each with a form field.

- [Change the logo and favicon](./change-the-logo.md): the favicon is the small icon on a browser tab
- [Change your style's colors](./change-the-colors.md)
- [Turn on light and dark style variations](./turn-on-style-variations.md)
- [Customize style properties](./customize-style-properties.md): fonts, sizes, spacing and everything else
- [Revert a style property](./revert-a-style-property.md): undo one change

## Change a style with code

Use these when no style property does what you want.

- [Add custom CSS to a style](./add-custom-css.md)
- [Upload an image for a style](./upload-a-style-image.md): for use in your CSS or templates
- [Set a style's asset locations](./set-a-styles-asset-locations.md): where the style's image files are kept
- [Templates in a style](./templates/index.md): change the HTML of the [templates](../../../concepts/styles-and-languages/templates.md) that pages are built from
- [Edit a style as files](./edit-a-style-as-files.md): use your own code editor and version control, on a self-hosted board

## Add, share or remove a style

- [Create a style](./create-a-style.md)
- [Install a style](./import-a-style.md): add one that someone else made
- [Export a style](./export-a-style.md): save it as a file, to use on another board
- [Delete a style](./delete-a-style.md)

## Choose who sees which style

- [Set the default style](./set-the-default-style.md): the one that guests and new members see
- [Let members choose a style](./let-members-choose-a-style.md)
- [Use a different style in one node](../../forums-and-content/nodes/use-a-different-style-in-a-node.md): for example, give a single forum its own look. A forum is one type of [node](../../../concepts/forums/index.md).

## Review your changes

- [See what a style has customized](./see-what-a-style-has-customized.md)
- [Revert customizations in a style](./revert-a-styles-customizations.md): undo many changes at once

## Related

- [Styles, templates and languages](../../../concepts/styles-and-languages/index.md): how the parts of a board's appearance fit together
- [Customize your board's appearance](../index.md): includes languages, navigation and widgets
- [Choose a style](../../../using/settings/choose-a-style.md): how members pick theirs
