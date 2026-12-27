---
title: Ship a style property
description: Add style properties and a group so style designers can customize an add-on's appearance from the style properties page.
type: how-to
covers:
  - extension-point:XF:style-property
  - route:XF:admin:style-properties/groups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [style property](../../../manual/concepts/styles-and-languages/style-properties.md) is a setting of a [style](../../../manual/concepts/styles-and-languages/styles.md), such as a color or a size, that your [templates](../../../manual/concepts/styles-and-languages/templates.md) and CSS read. As an add-on developer, add one when administrators and style designers are likely to want a different value in each style. For a setting that's the same in every style, [add an option](../options-and-permissions/add-an-option.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To use the admin control panel, you need the **Manage styles, style properties, and templates** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

Add the property to the master style, which holds the original values that every other style starts from. Do this in the admin control panel or from the command line. Names are shared by every add-on, so start yours with something unique.

### In the admin control panel

1. Go to **Appearance > Styles & templates > Style properties**, and choose **Master style** from the **Style:** menu.

2. To give your properties their own page, select **Add property group**. Enter a **Group name** such as `demoExample`, a **Title**, a **Display order** and your **Add-on**, then select **Save**. XenForo's own groups use display orders up to 2700.

3. Select the group, then **Add property**.

4. In **Property name**, enter the name your code will use, such as `demoExampleAccentColor`: up to 50 letters, numbers and underscores.

5. Enter a **Title** and a **Description**, which administrators see.

6. Choose the **Type**:

   - **CSS** gives administrators a set of CSS fields for one part of the page. Under **CSS components**, select which fields to offer, such as **Text** and **Padding**.
   - **Value** holds one value. Choose its **Value type** from the [table below](#value-types).

7. For a color or string that needs separate light and dark values, select **Enable variations**. Other value types can't have [variations](../../../manual/concepts/styles-and-languages/style-variations.md).

8. Check the **Group**, enter a **Display order**, and select your add-on in **Add-on**.

9. Select **Save**. The group's page opens.

10. Set the property's default value there, still in the master style, and select **Save**. A color can refer to another property, such as `@xf-paletteColor4`, so that it changes with the board's colors.

### From the command line

Run these in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:style-property-group Demo/Example:demoExample \
  --title="Example add-on" --order=3000
php cmd.php xf-make:style-property Demo/Example:demoExampleCardPadding \
  --group=demoExample --title="Card padding" --value-type=unit --value=10px --order=10
```

The output includes `Style property 'demoExampleCardPadding' created.`

For a **CSS** property, use `--type=css`, list the components in `--css-components`, such as `text,padding`, and give `--value` as a JSON object, such as `'{"padding": "10px"}'`.

The command can't set a value type's [formatting parameters](#value-types), so use the admin control panel for radio buttons, select menus and templates. If you add `--variations`, the command ignores `--value`. Set the default value on the group's page afterward.

## Use the property

In a `.less` template, write `@xf-` before the name of a **Value** property. A **CSS** property goes in as a set, or one field at a time. Here, `demoExampleCard` is a **CSS** property:

```less
.demoExampleCard
{
	.xf-demoExampleCard();
	padding: @xf-demoExampleCardPadding;
	border-left: 3px solid @xf-demoExampleAccentColor;
}

.demoExampleCard-title
{
	color: @xf-demoExampleCard--color;
}
```

In a page template, use `property()`:

```html
<xf:if is="property('demoExampleShowIcons')">...</xf:if>
```

## Value types

Enter **Value formatting parameters** one per line, as `name=value`.

| Value type | Holds | Value formatting parameters |
| --- | --- | --- |
| **String** | Text | Optional: `rows=4` for several lines, `code=true` for a code font. Don't use `rows` with variations, because only the default value could be edited |
| **Color** | A color, or a reference to another property | Optional: `hidePalette=true` stops the color picker offering the palette |
| **Unit** | A CSS size, such as `10px`. XenForo adds `px` to a whole number | None |
| **Number** | A number without a unit | Optional: `min`, `max`, `step`, `units` |
| **Boolean** | `1` or `0`, from a check box | Optional: `hideDependent=true` hides the properties that depend on this one while it's off |
| **Radio buttons**, **Select menu** | One of the choices you list | `value=Label` for each choice |
| **Template** | What your own admin template submits | `template=<template-name>`, and `type=scalar` or `type=array` |

A choice's label can be a [phrase](./add-a-phrase.md). In `list={{ phrase('demo_example_list') }}`, `list` is the value and the phrase is its label.

Two more fields on the property's form arrange a group's page. **Depends on** takes the name of a boolean property in the same group, and disables this property while that one is off. **Value grouping** takes a name that you choose, such as `cardLayout`. Neighboring properties with the same one are listed under a heading, "Card layout". For a different heading, add a phrase titled `style_prop_vgroup.cardLayout`.

## Check that it worked

Go to **Appearance > Styles & templates > Style properties**, choose a style other than **Master style** from the **Style:** menu, and select your group. The property is listed with its default value. Change it, select **Save**, and open a page that uses it in that style.

## Undo the change

1. Remove every use of the property from your templates. In LESS, a missing property counts as an empty value, which can stop the whole template from working.

2. Go to the group's page in the master style, and select **Edit** beside the property.

   :::danger
   Deleting a style property also deletes the values set for it in every style. This can't be undone.
   :::

3. Select **Delete**, and confirm.

To delete the group, go to **Appearance > Styles & templates > Style properties** in the master style, select **Edit** beside the group, then **Delete**. Any properties still in it aren't deleted. They move to **Ungrouped properties**.

## Related

- [Add CSS and LESS to an add-on](./add-css-and-less.md)
- [Customize style properties](../../../manual/running/appearance/styles/customize-style-properties.md): what administrators do with them
- [Style property groups](../../../manual/reference/style-properties.md): the core properties you can reuse
- [xf-make commands](../../reference/commands/xf-make.md): every argument of both commands
