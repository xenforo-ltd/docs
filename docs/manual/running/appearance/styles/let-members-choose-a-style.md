---
title: Let members choose a style
description: Decide which styles members and guests can switch to, and keep unfinished ones to administrators.
type: how-to
covers:
  - acp-task:XF:let-members-choose-a-style
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

If your [board](../../../concepts/board/index.md) has more than one [style](../../../concepts/styles-and-languages/styles.md), or look, members and guests can pick the one they like. The **Allow user selection** setting on each style decides whether it's offered. It's on when you create a style, so turn it off for one that isn't ready. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

You don't need a second style to offer light and dark mode. See [Turn on light and dark style variations](./turn-on-style-variations.md).

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Styles & templates > Styles**.
2. Select the switch in the style's row to turn **Allow user selection** on or off. The change is saved straight away.

On a narrow screen, the list doesn't show the switch. Select the style's title instead, select or clear **Allow user selection**, then select **Save**.

You can't turn it off for the default style, the one that everyone who hasn't chosen sees. To stop offering that one, [make another style the default](./set-the-default-style.md) first. To offer no choice at all, turn it off for every style except the default.

### What members see

With at least two styles to choose from, the name of the current style appears at the bottom of every page. Selecting it opens the list. Members can also choose in their account preferences. See [Choose a style](../../../using/settings/choose-a-style.md).

When you turn a style off:

- Anyone using it sees the default style from the next page they open. XenForo doesn't tell them why. If you turn it on again, they go back to it, unless they've since chosen another style, or saved their preferences while other styles were still offered.
- Administrators can still choose it. An asterisk after its name shows that other people can't.
- A forum, category or page that's [set to use the style](../../forums-and-content/nodes/use-a-different-style-in-a-node.md) still shows it to everyone.

## Check that it worked

Open your board in a private browser window, where you're a guest, and select the style's name at the bottom of the page. The list has only the styles you turned on. If there's no style name there, only one style is available.

## Undo the change

Select the switch again.

## Related

- [Create a style](./create-a-style.md)
- [Install a style](./import-a-style.md)
