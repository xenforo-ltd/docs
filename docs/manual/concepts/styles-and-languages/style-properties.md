---
title: Style properties
description: What style properties are, how they're grouped, and how templates and LESS read them.
type: explanation
covers:
  - concept:XF:style-properties
replaces:
  - /manual/appearance/style-properties
  - /manual/appearance/theming/style-properties
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Style properties are the settings of a [style](./styles.md): its colors, fonts, sizes, spacing, logo and similar values. Each has a form field in the admin control panel, so an administrator can change a lot of a board's look without writing code. If you do write code, your CSS and [templates](./templates.md) can use the same values.

## How properties are grouped

At **Appearance > Styles & templates > Style properties**, properties are listed in groups named after what they affect, such as **Header and navigation**, **Buttons**, **Messages** and **Typography**. [Style property groups](../../reference/style-properties.md) lists them all. The **Style:** menu at the top of the screen chooses which style you're editing. [Add-ons](../board/add-ons.md) can add their own groups and properties. To change properties, you need the **Manage styles, style properties, and templates** [administrator permission](../groups-and-permissions/administrators.md).

There are two kinds of property:

- **Single values**: a color, some text, a size such as `15px`, a number, an on/off setting, or a choice from a list. They're at the top of a group's page, under **Settings**.
- **Sets of CSS values** for one part of the page, such as **Header/logo row**. Each has its own section, with fields for things like text, background, border and padding. Most also have a field for extra CSS.

## Colors that depend on other colors

Two groups work together to color the whole board:

- **Color palette** holds the few colors your board is built from, such as **Color 4** and **Neutral 1**.
- **Basic colors** gives those colors jobs, such as **Text color**, **Link color** and **Content background color**.

The value of a property can be a reference to another property. In XenForo's original style, the default value of **Link color** is `@xf-paletteColor4`, which means "the same as **Color 4** in the palette". Change **Color 4**, and links change with it, as does everything else that refers to it.

So start with the palette when you want a different color scheme, and change a basic color when only that one job needs a different color. See [Change your style's colors](../../running/appearance/styles/change-the-colors.md).

## Values you've changed

A style inherits each property from its [parent style](./style-inheritance.md) until you change it. The property's page marks where its value comes from:

- **Revert customized value**: the value was changed in this style. Select this and save to go back to the inherited value.
- **Value inherited**: the value was changed in a parent style.
- **Custom property**: the property itself was created in this style, and doesn't exist in its parents.

A property with no mark has XenForo's or an add-on's original value.

Color properties, the logo and the style type can also have a second value for a light or dark version of the style. See [Style variations](./style-variations.md).

## How templates and LESS read properties

Every property has a name for use in code. **Link color** is `linkColor`, for example. LESS is the extended form of CSS that XenForo styles are written in, and [CSS and LESS in styles](./css-and-less.md) explains it.

| Where | To use | Write |
| --- | --- | --- |
| LESS | A single value | `@xf-linkColor` |
| LESS | A whole set of CSS values | `.xf-publicHeader();` |
| LESS | One value from a set | `@xf-publicHeader--background-color` |
| A template | A single value | `{{ property('publicLogoUrl') }}` |

For example, this rule in a style's CSS gives an element the board's link color, and follows it if you change it later:

```less
.my-notice
{
	color: @xf-linkColor;
}
```

Use properties in your own CSS rather than fixed colors, and your additions keep matching the style, including in its light and dark variations.

## Related

- [Customize style properties](../../running/appearance/styles/customize-style-properties.md)
- [Revert a style property](../../running/appearance/styles/revert-a-style-property.md)
- [Change the logo and favicon](../../running/appearance/styles/change-the-logo.md)
- [Add custom CSS to a style](../../running/appearance/styles/add-custom-css.md)
- [Ship a style property](../../../devs/guides/templates/add-a-style-property.md): for add-on developers
