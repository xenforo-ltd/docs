---
title: Parent and child styles
description: How child styles inherit templates and style properties from their parent and the master style, and why to make your changes in a child style.
type: explanation
covers:
  - concept:XF:style-inheritance
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Every [style](./styles.md) is based on another one. A child style starts out identical to its parent, and you change only what should be different. This matters to any administrator with more than one style: it decides which styles a change reaches, and where to make it.

## The master style

XenForo's original [templates](./templates.md) and [style properties](./style-properties.md) belong to the master style, which every other style is built on. It isn't in your list of styles, and you don't edit it (only add-on developers do, with [development mode](../../../devs/concepts/add-ons/development-mode.md) on). When you upgrade XenForo or an [add-on](../board/add-ons.md), the originals in the master style are replaced. The changes you made in your own styles are kept.

A style's **Parent style** setting says what it's based on. With **(No parent)**, a style is based directly on the master style. The **Default style** on a new board is set up this way.

## How a value is found

For each template and each style property, XenForo looks in the style itself, then its parent, then the parent's parent, and finally the master style. It uses the first version it finds.

Suppose your board has these styles:

- Default style
  - Club colors
    - Club colors, large text

| You change | Default style | Club colors | Club colors, large text |
| --- | --- | --- | --- |
| Nothing | Original link color | Original link color | Original link color |
| The link color to green in Club colors | Original | Green | Green |
| Then the link color to blue in Default style | Blue | Green | Green |

The last change doesn't reach Club colors, because that style has its own link color. A style's own version always wins over its parent's. If you revert the link color in Club colors, which removes that style's own version, it and its child turn blue.

## What counts as one change

Inheritance works on a whole template or a whole style property, never on part of one:

- **A template** you edit in a child style becomes a full copy there. Later changes to the same template in the parent, or in a XenForo upgrade, don't reach that copy. See [Outdated templates and phrases](./outdated-templates-and-phrases.md).
- **A style property** that holds several values, such as the text color and background of the header, is also copied whole. Change one of its values in a child style, and the others stop following the parent too.

The fewer things you change in a child style, the more it keeps up with its parent.

A style's **Enable variations** and **Allow user selection** settings aren't inherited. You set them on each style.

## Why use a child style

You can change **Default style** directly, and your changes still survive an upgrade. Working in a separate style has these advantages:

- **You keep an unchanged style to compare with.** If a page looks wrong, switch to **Default style**. If the page looks right there, the cause is in your own style.
- **You can work out of sight.** Turn off **Allow user selection** on the new style, and only administrators can select it until it's ready.
- **You can share changes between styles.** Put your logo in a parent style, and every child has it.

This also applies to a style that someone else made. Make a child of it for your own changes, and you can update the original without overwriting them.

## Change or remove a parent

You can give a style a different parent at any time. It keeps the changes made in the style itself, and inherits everything else from the new parent. A style can't be its own parent, or the child of one of its own children.

If you delete a style that has children, they move up to the deleted style's parent. They lose anything they inherited from the deleted style.

## Related

- [Create a style](../../running/appearance/styles/create-a-style.md): includes choosing its parent
- [See what a style has customized](../../running/appearance/styles/see-what-a-style-has-customized.md)
- [Revert customizations in a style](../../running/appearance/styles/revert-a-styles-customizations.md): go back to the parent's version
- [Compare a template with its parent](../../running/appearance/styles/templates/compare-a-template-with-its-parent.md)
