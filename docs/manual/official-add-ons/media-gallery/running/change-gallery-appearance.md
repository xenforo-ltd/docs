---
title: Change how the gallery looks
description: Use a different style for gallery pages, adjust gallery style properties and lightbox navigation.
type: how-to
covers:
  - acp-task:XFMG:change-gallery-appearance
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

The pages of [XenForo Media Gallery](../index.md) use your board's [style](../../../concepts/styles-and-languages/styles.md), its overall look. An administrator can give them a style of their own, choose where the list of categories appears, and decide what happens when someone selects a picture in a gallery list. The three changes are separate, so make only the ones you want. Each needs an [admin permission](../../../concepts/groups-and-permissions/administrators.md): **Manage options** for the style and the lightbox, and **Manage styles, style properties, and templates** for the category list.

## Steps

### Use a different style for the gallery

A dark style can suit photos, for example, even if the rest of your board is light.

1. [Create the style](../../../running/appearance/styles/create-a-style.md), if you don't have it yet, and leave its **Allow user selection** setting on. Only styles with that setting are offered in step 3.
2. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Options > XenForo Media Gallery**.
3. In **Override default style**, choose the style.
4. Select **Save**.

Everyone then sees the gallery in that style, including members who chose a different one for themselves. Gallery lists under **What's new** keep the style of the rest of the board.

### Choose where the category list appears

The gallery always lists its [categories](../concepts/categories.md) in the column beside the media. It can also show them above the media, in a list like the one of your forums.

1. Go to **Appearance > Styles & templates > Style properties**.
2. If you have more than one style, choose the one that the gallery uses from the **Style:** menu.
3. Select **XFMG: Appearance**.
4. Set **Display category list**:
   - **Container list only**, the default, shows the list on the page of a category that only groups other categories.
   - **Always** also shows it on the gallery's front page, if there's more than one top-level category, and in any category that has others inside it.
   - **Never** leaves only the list at the side.
5. Select **Save**.

### Turn lightbox navigation on or off

The lightbox is a viewer that opens over the page. It opens when someone selects an item's picture in a list. From it, they can go from one item to the next on that page of the list, with the information and comments beside each one on wider screens. Without it, the picture opens the item's own page, as the title always does.

1. Go to **Setup > Options > XenForo Media Gallery**.
2. Select **Enable media list lightbox navigation** to use the lightbox, or clear it. It's on by default.
3. Select **Save**.

## Check that it worked

Select **Media** at the top of the board (on a narrow screen, it's behind the button with three lines). The page should be in the style you chose, with the category list where you set it. Select an item's picture in the list to see whether the lightbox opens.

## Undo the change

Set **Override default style** back to the empty choice at the top of its list, or select **Enable media list lightbox navigation** again. For the category list, select **Revert customized value** beside **Display category list**, then **Save**.

## Related

- [Customize style properties](../../../running/appearance/styles/customize-style-properties.md): change fonts, spacing and more
- [Thumbnails and posters](../concepts/thumbnails-and-posters.md): the size of the pictures in gallery lists
- [Show gallery content in widgets](./show-gallery-widgets.md)
- [Media Gallery options](../reference/options.md)
