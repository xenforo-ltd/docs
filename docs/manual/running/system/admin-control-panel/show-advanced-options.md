---
title: Show advanced options
description: Turn on advanced mode to show the admin control panel options that are hidden by default.
type: how-to
covers:
  - acp-task:XF:show-advanced-options
  - route:XF:admin:account
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Some of the [options](../../../concepts/board/options.md) that control your [board](../../../concepts/board/index.md) are hidden, because most boards never need to change them. Turn on advanced mode when you're looking for an option that isn't on the page where these docs say it is. You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage options** admin permission.

Advanced mode changes only what you see. Other administrators each have their own setting, and a hidden option keeps working with whatever value it has.

## Steps

1. In the [admin control panel](./index.md), select the gears icon at the top right.
2. At the bottom of the menu that opens, select **Show advanced options**. There's nothing to save.

There are two other ways to turn it on:

- Go to **Setup > Options** and select **Show advanced options** above the list of groups.
- On a page that says "This list contains advanced options which may be hidden.", select **Enable advanced mode.** at the end of the message.

Both disappear while advanced mode is on.

## Check that it worked

Go to **Setup > Options > Admin control panel**. You should see **Quick search content types**, which is an advanced option.

Advanced options appear in their usual places among the others, with nothing to mark them as advanced. Read an option's explanation before you change it.

## Undo the change

Select the gears icon and clear **Show advanced options**. The advanced options are hidden again, and any changes you saved to them stay in effect.

## Related

- [Change an option](./change-an-option.md)
- [Search the admin control panel](./search-the-admin-control-panel.md): open an advanced option without turning on advanced mode
- [Options by group](../../../reference/options/index.md)
