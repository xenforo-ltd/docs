---
title: Turn on light and dark style variations
description: Give a style a light and a dark version, so visitors can pick one or follow their device's setting, and choose the colors for each.
type: how-to
covers:
  - acp-task:XF:turn-on-style-variations
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

[Style variations](../../../concepts/styles-and-languages/style-variations.md) give one [style](../../../concepts/styles-and-languages/styles.md) two sets of colors, normally light and dark, and visitors choose between them. They're already on in a new board's style and in any style you create. An upgrade from a version before XenForo 2.3 leaves them off in the styles you already had. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- As soon as you turn variations on, visitors whose device is set to dark see the dark colors, even if you haven't checked them yet. To prepare out of sight, [create a style](./create-a-style.md) based on this one, with **Allow user selection** off, then follow the steps on this page in the new style. When it's ready, turn on **Allow user selection** and [make it the default](./set-the-default-style.md).
- If you have a logo that's hard to see on a dark background, prepare a second version at the same size.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Styles**, and select the style's title.
2. Select **Enable variations**, then select **Save**.
3. Go to **Appearance > Styles & templates > Style properties**, choose the style from the **Style:** menu, and select **Color palette**. Each color now has two fields, **Default** and **Alternate**.
4. Check **Style type**, the first setting. It says whether each set of colors is **Light** or **Dark**. The original setting is **Light** for **Default** and **Dark** for **Alternate**. If your style's own colors are for a dark background, swap the two, so that **Default** is **Dark** and **Alternate** is **Light**. In that case, set the **Alternate** value of every color in step 7 too, not only the marked ones, because XenForo's own **Alternate** values are made for a dark version. **Default** and **Alternate** need different settings here for visitors to get the **Light** and **Dark** choices.
5. Set the **Alternate** value of each color. If you've only ever changed the **Default** values, the **Alternate** ones are probably still XenForo's, and won't match your color scheme. [Change your style's colors](./change-the-colors.md) says what each color is for.
6. Select **Save**.
7. Open **Basic colors**, and do the same for any color marked **Revert customized value** or **Value inherited**, which means it has been changed in this style or a parent style. Select **Save**.
8. Open **Basic options**, and check both **Logo URL** fields. If you changed your logo while variations were off, **Alternate** may still have the old one. [Upload a second logo](./change-the-logo.md), or clear **Alternate** to use the same logo for both. Select **Save**.

## Check that it worked

Open the board in this style. If you use a different style yourself, [choose this one](../../../using/settings/choose-a-style.md) first. At the bottom of the page there's an icon labeled **Style variation** when you point to it. Select it, choose **Light**, then **Dark**, and look at a few pages in each, including a thread and the reply box.

If part of a page keeps the same color in both, that color is probably fixed in one place: in your [custom CSS](./add-custom-css.md), or in a style property that has only one value, such as **Header/logo row**. Replace the fixed color with the name of a color property, such as `@xf-contentBg`, and it changes with the variation.

## Undo the change

Open the style again, as in step 1, clear **Enable variations**, and select **Save**. Everyone then sees the **Default** values. Your **Alternate** values are kept, and come back if you turn variations on again.

## Turn dark mode on or off for everyone

To give everyone the same colors, turn variations off, as in [Undo the change](#undo-the-change). Everyone then sees the **Default** colors, whatever their device is set to or they chose before, and the **Style variation** icon is gone. Do this in each style that visitors can use.

- **Light for everyone:** that's all you need if your **Default** colors are light, as they are in XenForo's original style.
- **Dark for everyone:** XenForo has no setting for this. It works only in a style whose **Default** colors are dark. You can [install a dark style](./import-a-style.md) and [make it the default](./set-the-default-style.md). To use the dark colors of your own style, first copy the **Alternate** value over the **Default** one for every property that has both fields, including **Style type**, then turn variations off.

You can't keep both versions and start everyone on dark. Until a visitor chooses, the board follows their device.

## Related

- [Switch between light and dark mode](../../../using/settings/light-and-dark-mode.md): what members do
- [CSS and LESS in styles](../../../concepts/styles-and-languages/css-and-less.md): use style properties in your own CSS
- [Change your control panel preferences](../../system/admin-control-panel/change-your-admin-preferences.md): light or dark for the control panel, which is separate
