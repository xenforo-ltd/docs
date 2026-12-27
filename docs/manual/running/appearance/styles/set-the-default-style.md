---
title: Set the default style
description: Choose the style that guests see, and members who haven't picked one for themselves.
type: how-to
covers:
  - acp-task:XF:set-the-default-style
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

The default style is the [style](../../../concepts/styles-and-languages/styles.md), or look, that your [board](../../../concepts/board/index.md) has for guests and for every member who hasn't chosen another. Change it to launch a new look. It can be any of your styles, not only the one named **Default style**. You need to be an administrator with the **Manage styles, style properties, and templates** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Turn on **Allow user selection**](./let-members-choose-a-style.md) for the style. The default style must have it on.
- Look at the style on your own board first: at the bottom of any page, select the name of the style you're using, then choose the new one. The change below reaches your visitors at once.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Appearance > Styles & templates > Styles**.
2. Select the round button in the row of the style you want. The change is saved straight away.

If you see "It is not possible to prevent users from selecting the default style.", the style has **Allow user selection** turned off. Reload the page, turn on **Allow user selection** for that style, then select the round button again.

You can make the same choice with the **Default style** option at **Setup > Options > Appearance**, which needs the **Manage options** admin permission. It lists only the styles that have **Allow user selection** on.

## Check that it worked

Open your board in a private browser window, where you're a guest. It has the new style.

Some people still see a different one:

- **Members who chose a style** keep it. To move them all to the new default, [turn off **Allow user selection**](./let-members-choose-a-style.md) for the style they use. Administrators aren't moved, because they can use any style.
- **A forum, category or page with a style of its own** keeps it. These are types of [node](../../../concepts/forums/index.md), the items in your forum list. See [Use a different style in one node](../../forums-and-content/nodes/use-a-different-style-in-a-node.md).

Emails use the default style too, unless you've chosen another in the **Default email style** option on the same options page.

## Undo the change

Select the round button of the previous style.

## Related

- [Create a style](./create-a-style.md)
- [Choose a style](../../../using/settings/choose-a-style.md): how members pick their own
- [Appearance options](../../../reference/options/appearance.md)
