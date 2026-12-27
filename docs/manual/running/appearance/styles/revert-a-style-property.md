---
title: Revert a style property
description: Return a customized style property to the parent style's value.
type: how-to
covers:
  - acp-task:XF:revert-a-style-property
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

If you've changed a [style property](../../../concepts/styles-and-languages/style-properties.md), such as a color or a font size, and want the original back, revert it. The [style](../../../concepts/styles-and-languages/styles.md) then uses the value from its [parent style](../../../concepts/styles-and-languages/style-inheritance.md), or XenForo's original if no parent has changed it. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Reverting is different from typing the old value back in. A property you retype still counts as changed, so it doesn't follow later changes to the parent style or to XenForo.

## Before you start

If you might want your value again, copy it somewhere first. XenForo doesn't keep it.

## Steps

1. In the admin control panel, go to **Appearance > Styles & templates > Style properties**.

2. If your board has more than one style, choose the one you changed from the **Style:** menu above the list.

3. Select the group that holds the property, such as **Color palette**. If you don't remember which group it was, [see what the style has customized](./see-what-a-style-has-customized.md).

4. Find the property, and select **Revert customized value** beside its name. You can do this for several properties in the group.

   The whole property reverts. For a color with **Default** and **Alternate** values, that means both. For a section with several fields, such as **Header/logo row**, it means all of them.

5. Select **Save**.

If the property has a different mark, there's nothing to revert in this style:

- **Value inherited** means that a parent style changed it. Choose the parent from the **Style:** menu, and revert it there. This also affects the parent's other child styles.
- **Custom property** means that the property was created in this style, so there's no earlier value to go back to.

## Check that it worked

The **Revert customized value** mark is gone, and the field shows the earlier value. If that value comes from a change in a parent style, the property is now marked **Value inherited**.

## Undo the change

Enter the value you copied, and select **Save**.

## Related

- [Revert customizations in a style](./revert-a-styles-customizations.md): revert many properties and templates at once
- [Customize style properties](./customize-style-properties.md)
- [Revert a template](./templates/revert-a-template.md)
