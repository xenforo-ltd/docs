---
title: Change your style's colors
description: Set the style's main colors in the color palette style properties, which the rest of the style uses.
type: how-to
covers:
  - acp-task:XF:change-the-colors
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Change your [board's](../../../concepts/board/index.md) color scheme by setting a few main colors, called the color palette. Buttons, links, backgrounds and the header all take their colors from it, so you don't have to change each one. The palette is part of a [style](../../../concepts/styles-and-languages/styles.md), the board's overall look, and is made of [style properties](../../../concepts/styles-and-languages/style-properties.md), which are its settings. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

If your board is busy, consider making your changes in a [new style](./create-a-style.md) that only administrators can select. Changes to a style that's in use show as soon as you save.

## Steps

Change the color palette to recolor the whole style, or a basic color to change one kind of element.

### Change the whole color scheme

1. In the admin control panel, go to **Appearance > Styles & templates > Style properties**.

2. If your board has more than one style, choose the one to change from the **Style:** menu above the list.

3. Select **Color palette**. These are the colors, with their main uses in XenForo's original style:

   | Colors | Used for |
   | --- | --- |
   | **Color 1** to **Color 5** | Your main color, from lightest to darkest. **Color 5** is the header background, and **Color 4** is the default button background. |
   | **Accent 1** to **Accent 3** | A second color, from lightest to darkest, for things that should stand out, such as selected items and new message markers |
   | **Neutral 1** to **Neutral 3** | Content backgrounds and text, from lightest to darkest |

4. Select the color box at the end of a field. Choose a color in the panel that opens, then select **Update**. You can also type a color code such as `#2563eb` into the field.

   Keep each set in order from lightest to darkest. XenForo puts light colors on top of dark ones, such as **Color 1** for the text of a **Color 4** button, so text can become unreadable if you mix them up.

5. If each color has two fields, **Default** and **Alternate**, the style has light and dark [variations](../../../concepts/styles-and-languages/style-variations.md). Set both, because changing one doesn't change the other. Keep the same order in the dark set, with **Neutral 1** lightest and **Neutral 3** darkest: don't reverse it to get a dark background. In the dark variation, XenForo already uses the dark neutral colors for backgrounds and the light ones for text.

6. Select **Save**.

### Change one color only

The **Basic colors** group sets the color of each kind of element, in fields such as **Link color** and **Page background color**. Change a color there when you want to leave the rest of the scheme alone.

1. Go to **Appearance > Styles & templates > Style properties**, choose the style, and select **Basic colors**.
2. Select the color box at the end of the field you want to change. For example, **Major heading background color** is the background of block headers, the bars at the top of blocks such as the categories on the forum list, and **Major heading text color** is their text. If a color has two fields, **Default** and **Alternate**, set both: they're for the light and dark variations.
3. To use a color that's already in the style, select the **Palette** or **Basic** tab, then the color. The field shows its name, such as `@xf-paletteColor3`, and follows that color if you change it later. For any other color, use the **Picker** tab.
4. Select **Update**, then **Save**.

Some fields hold a calculation, such as `darken(@xf-contentBg, 8%)`, which means "8% darker than the content background". Leave these alone unless you want to replace them with a color of your own.

## Check that it worked

Open the board in the style you changed. If you use a different style yourself, [choose this one](../../../using/settings/choose-a-style.md) first. Look at a forum's thread list and a thread, and check that you can read the text on buttons, in the header and in links. If the style has variations, select the **Style variation** icon at the bottom of the page and check both.

If something kept its old color, it may have its own setting in another group, or in [custom CSS](./add-custom-css.md). See [Customize style properties](./customize-style-properties.md).

## Undo the change

In the same group, select **Revert customized value** beside each color you changed, then select **Save**. See [Revert a style property](./revert-a-style-property.md).

## Related

- [Turn on light and dark style variations](./turn-on-style-variations.md)
- [Change the logo and favicon](./change-the-logo.md)
- [Style a user group's names and banners](../../members/groups-and-permissions/style-a-user-group.md): color usernames
