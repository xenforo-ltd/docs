---
title: Add custom CSS to a style
description: Put your own CSS and LESS in the extra.less template, where XenForo upgrades leave it alone.
type: how-to
covers:
  - acp-task:XF:add-custom-css
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

CSS is the code that sets how a page looks. Add your own to a [style](../../../concepts/styles-and-languages/styles.md) when no [style property](../../../concepts/styles-and-languages/style-properties.md), such as a color or font size setting, makes the change you want. It goes in `extra.less`, a [template](../../../concepts/styles-and-languages/templates.md) that XenForo leaves empty for this purpose, so an upgrade doesn't overwrite it or make it outdated. You can write ordinary CSS there, or LESS, a language that adds variables and other shortcuts to CSS. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and to know some CSS.

## Before you start

- Look for a [style property](./customize-style-properties.md) that does the job. It needs no code.
- To try your CSS out of sight, work in a [new style](./create-a-style.md) that only administrators can select.
- Find the class name of the part you want to change. On your board, right-click that part and select your browser's **Inspect** command. The class names are in the HTML it shows, such as `p-title-value` for the title at the top of a page.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Styles & templates > Templates**.

2. Open the **Style:** menu above the list and choose the style to change.

3. On the **Public** tab, type `extra.less` in the filter box, then select **extra.less** in the list.

4. Add your CSS in the large box, below anything that's already there. For example, this makes page titles bold and gives them the style's link color:

   ```less
   .p-title-value
   {
   	color: @xf-linkColor;
   	font-weight: @xf-fontWeightHeavy;
   }
   ```

   The names that start with `@xf-` are style properties. Use them instead of fixed values such as `#0f578a` where you can: the colors then follow the style's light and dark [variations](../../../concepts/styles-and-languages/style-variations.md). [CSS and LESS in styles](../../../concepts/styles-and-languages/css-and-less.md) explains them.

5. Select **Save**.

If the box already holds CSS from a parent style, keep it. Saving gives this style its own copy of the template, and later changes to the parent's copy don't reach it. See [Parent and child styles](../../../concepts/styles-and-languages/style-inheritance.md).

### Make forum descriptions bigger

No style property sets the size of the descriptions on the forum list by itself. Add this to `extra.less` in the same way, and change `17px` to the size you want. They're `13px` in XenForo's original style.

```less
.node-description
{
	font-size: 17px;
}
```

On a computer, that style shows a description only in a tooltip, when you point at the forum's name, and this CSS doesn't change the tooltip. To show descriptions on the page, set the [style property](./customize-style-properties.md) **Description display style**, in the **Node/forum list** group, to **Inline**.

For the forums' names, use `.node-title` instead of `.node-description`.

## Check that it worked

Open a page of your board in the style you changed, and reload it. To change style, select the current style's name at the bottom of the page. The admin control panel doesn't use your CSS, so you won't see a change there.

If nothing changed:

- **Only this rule has no effect.** One of XenForo's rules may be more specific. Inspect the part again to see which rule sets its look, and use the same selector in yours.
- **None of your CSS works anymore.** There's probably a mistake in it, such as a missing brace. XenForo doesn't check for these when you save. It leaves out the whole template and records the error in the [server error log](../../system/logs-and-maintenance/review-server-error-log.md).

## Undo the change

Delete your CSS from `extra.less` and save. You can also [go back to an earlier version](./templates/view-template-history.md) of the template, or [revert it](./templates/revert-a-template.md) to remove everything this style has added.

## Related

- [Upload an image for a style](./upload-a-style-image.md)
- [Set a style's asset locations](./set-a-styles-asset-locations.md): use your own images and fonts in your CSS
- [Style a user group's names and banners](../../members/groups-and-permissions/style-a-user-group.md): needs no change to `extra.less` unless you want a banner class of your own
- [Edit a template](./templates/edit-a-template.md): change a page's HTML
