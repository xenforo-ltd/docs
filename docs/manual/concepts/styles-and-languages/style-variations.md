---
title: Style variations
description: How a style can have default and alternate (light and dark) values for style properties, and how members switch between them.
type: explanation
covers:
  - concept:XF:style-variations
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Style variations let one [style](./styles.md) have two sets of colors, normally a light one and a dark one. With a light and a dark set, each visitor can pick one, or let their device decide. Administrators set the colors, and turn variations on or off for each style. Without them, you'd need a separate style for dark mode.

## Default and alternate values

Some [style properties](./style-properties.md) can hold two values: **Default** and **Alternate**. In XenForo itself, these are:

- every color, apart from the ones used only in emails
- the logo, so you can use one that's readable on a dark background
- **Style type**, which says whether each variation is light or dark

Everything else, such as fonts, sizes, spacing and page layout, is the same in both.

When variations are on, these properties show two fields side by side. If you leave the alternate value empty, or give it the same value as the default, both variations use the default value.

In XenForo's original style, the default is light and the alternate is dark. A style can have them the other way round. Set **Style type** to match the colors you use, because it decides which variation visitors get when they choose **Light** or **Dark**. It's the first setting in the **Color palette** group of the style's properties.

## What visitors choose

If a style's two variations have different style types, visitors can choose:

- **System**: follow the light or dark setting of their device or browser. Everyone starts with this.
- **Light**
- **Dark**

If both variations have the same style type, the choices are **Default** and **Alternate** instead, and everyone starts with **Default**.

The control is an icon at the bottom of each page, labeled **Style variation** when you point to it. Members can also set it in their preferences. A member's choice is saved in their account, and a guest's in a browser cookie. [Switch between light and dark mode](../../using/settings/light-and-dark-mode.md) has the steps.

The icon doesn't appear on pages where the style has variations turned off, or where a [node](../forums/index.md) shows a different style from the one the visitor uses elsewhere.

## Styles with variations turned off

Each style has an **Enable variations** setting. It's on in a new board's style and in any style you create. An upgrade from a version before XenForo 2.3 turns it off for the styles you already had, because they were made without alternate values in mind.

With the setting off, every visitor sees the default values. Any alternate values are hidden, not deleted, and they come back when you turn it on again. A child style doesn't take this setting from its [parent](./style-inheritance.md). See [Turn on light and dark style variations](../../running/appearance/styles/turn-on-style-variations.md).

Before you turn variations on for a style with your own colors, check the alternate value of each color you changed. Your default colors may have been chosen for a light background only. Also check any [custom CSS](./css-and-less.md) that has fixed colors in it, because those don't change with the variation.

## Emails and the admin control panel

Emails always use the default values. In the admin control panel, each administrator has a separate light or dark choice, which doesn't affect what they see on the board. See [Change your control panel preferences](../../running/system/admin-control-panel/change-your-admin-preferences.md).

## Related

- [Turn on light and dark style variations](../../running/appearance/styles/turn-on-style-variations.md)
- [Change your style's colors](../../running/appearance/styles/change-the-colors.md)
- [Change the logo and favicon](../../running/appearance/styles/change-the-logo.md): use a different logo for each variation
