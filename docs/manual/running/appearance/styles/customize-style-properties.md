---
title: Customize style properties
description: Change a style's colors, fonts, sizes and other settings through its style properties instead of editing CSS.
type: how-to
covers:
  - acp-task:XF:customize-style-properties
  - acp-navigation:XF:styleProperties
  - route:XF:admin:style-properties
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Style properties](../../../concepts/styles-and-languages/style-properties.md) are the settings of a [style](../../../concepts/styles-and-languages/styles.md), your board's overall look. Each one has a form field, so you can change fonts, sizes, spacing and more without writing code. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The [logo](./change-the-logo.md) and [colors](./change-the-colors.md) are style properties too, and have their own guides.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Style properties**.

2. If your board has more than one style, choose the one to change from the **Style:** menu above the list. The page opens with the style you worked on last.

3. Select the group that holds the property. These are some common ones:

   | To change | Group | Property |
   | --- | --- | --- |
   | The font | **Typography** | **User Interface Font** for most text, **Body Text Font** for messages |
   | The text size | **Typography** | **Normal font size** and the other sizes |
   | How wide pages get | **Page setup** | **Maximum page width** |
   | How rounded corners are | **Borders and spacing** | **Medium border radius** and the other sizes |
   | The bars at the top of blocks | **Blocks** | **Block header**. For its color, [change **Major heading background color**](./change-the-colors.md#change-one-color-only) instead. A gradient in its **Extra** field covers the background color set here. |
   | The header behind the logo | **Header and navigation** | **Header/logo row** |

   [Style property groups](../../../reference/style-properties.md) lists every group. If you know a property's name, you can also search for it with the search icon at the top of the control panel.

4. Change the value. What you enter depends on the property:

   - **A size** needs a unit, such as `15px`. If you enter a whole number on its own, XenForo adds `px`.
   - **Two fields side by side**, labeled **Default** and **Alternate**, hold the values for the style's light and dark [variations](../../../concepts/styles-and-languages/style-variations.md). Colors, the logo and **Style type** can have them. Changing one doesn't change the other, so check both.
   - **A value that starts with `@xf-`** is the name of another property, and means "the same as that one". If you replace it with a value of your own, it stops following the other property.
   - **A section with its own heading**, such as **Header/logo row**, holds several settings for one part of the page, such as text, background, border or padding. Select the heading to open it. Fill in only the fields you need. The **Extra** field takes your own CSS for that part.

5. Select **Save**. This saves every property in the group.

A property you've changed is marked **Revert customized value**. Any [child styles](../../../concepts/styles-and-languages/style-inheritance.md) get the new value too, unless they have their own.

## Check that it worked

Open a page on the board that shows what you changed, in the style you changed. If you use a different style yourself, [choose this one](../../../using/settings/choose-a-style.md) first. The change shows when the page loads, with nothing to rebuild.

## Undo the change

Select **Revert customized value** beside the property, then select **Save**. See [Revert a style property](./revert-a-style-property.md).

## Related

- [Add custom CSS to a style](./add-custom-css.md): for changes that no property covers
- [See what a style has customized](./see-what-a-style-has-customized.md)
- [Ship a style property](../../../../devs/guides/templates/add-a-style-property.md): for add-on developers
