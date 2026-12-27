---
title: Change an option
description: Find a board-wide setting by its group or with the quick search, change its value and save it.
type: how-to
covers:
  - acp-task:XF:change-an-option
  - acp-navigation:XF:options
  - route:XF:admin:options
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[Options](../../../concepts/board/options.md) are the settings that apply to your whole [board](../../../concepts/board/index.md), such as its title or whether people can register. These steps work for any of them. You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage options** admin permission.

## Before you start

- XenForo doesn't have a button that puts an option back to its earlier value. Note the value before you change it.
- If other instructions brought you here, note the name of the option and its group. **Setup > Options > Basic options** means the option is in the group called **Basic options**.

## Steps

1. In the [admin control panel](./index.md), go to **Setup > Options**. You see a list of groups, each with a description.

2. Select the group your option is in. To shorten the list, type part of a group's name in the **Filter...** box above it. The box doesn't look at the options inside the groups.

   If you know the option's name but not its group, [use the quick search](./search-the-admin-control-panel.md) instead. It opens the right group at that option.

3. Find the option and read the explanation below it, then change its value.

4. Select **Save** at the bottom of the page. This saves every option on the page, so check that you haven't changed another one by accident.

You see "Your changes have been saved." If you see an error instead, nothing on the page was saved. Correct the value it mentions and save again.

To move to another group, select the title at the top of the page and choose one from the menu. The gears icon at the top right of every page in the admin control panel has the same list.

## If you can't find an option

- **It may be an advanced option.** These are hidden until you [show advanced options](./show-advanced-options.md).
- **It may belong to an [add-on](../../../concepts/board/add-ons.md)** that's disabled. See [Find an add-on's options](../add-ons/find-an-add-ons-options.md).
- **It may not be an option.** For example, what members can do is set with [permissions](../../../concepts/groups-and-permissions/permissions.md).

:::note[XenForo Cloud]
On XenForo Cloud, a few options are [managed for you](../../../xenforo-cloud/how-cloud-changes-the-admin-control-panel.md).
:::

## Check that it worked

Most changes apply to the board straight away. Open the page of the board that the option affects and reload it.

## Undo the change

Set the option back to its earlier value and save. If you didn't note it, [Options by group](../../../reference/options/index.md) lists the default value of each option.

## Related

- [Change board settings](../board-settings/index.md): steps for common settings, such as the board's title
- [Options by group](../../../reference/options/index.md): what every option does
- [View the admin log](../logs-and-maintenance/view-the-admin-log.md): see who changed an option
