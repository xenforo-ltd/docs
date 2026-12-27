---
title: Add an option group
description: Give your add-on's options their own page in the admin control panel.
type: how-to
covers:
  - extension-point:XF:option-group
  - route:XF:admin:options/groups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An option group is a page of [options](../../../manual/concepts/board/options.md) under **Setup > Options** in the admin control panel, such as **Basic options**. As an add-on developer, add a group when your add-on has several options of its own, so that administrators find them in one place. For a single option, you can use an existing group.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To use the admin control panel, you need the **Manage options** admin permission.

## Steps

Add the group in the admin control panel or from the command line.

### In the admin control panel

1. Go to **Setup > Options**.
2. Select **Add option group**. This button appears only in development mode.
3. In **Group ID**, enter an ID of up to 50 letters, numbers and underscores, such as `demoExample`. IDs are shared by every add-on on the board, so make yours unique.
4. Enter a **Title** and, optionally, a **Description**, which administrators see in the list of groups and at the top of the group's page.
5. Optionally, enter the [Font Awesome](https://fontawesome.com/) class of an **Icon**, such as `fa-chart-bar`. Without one, the group shows a cogs icon.
6. Enter a **Display order**. Groups are listed from the lowest number to the highest.
7. To show the group only when [debug mode](../../concepts/add-ons/debugging.md) is on, select **Display this group in debug mode only**.
8. In **Add-on**, select your add-on.
9. Select **Save**.

The form also has **Show in advanced mode only**, which hides the group from administrators who haven't chosen to [show advanced options](../../../manual/running/system/admin-control-panel/show-advanced-options.md). XenForo doesn't include this setting in an add-on release, so it has no effect on the boards that install your add-on. To hide settings there, select it on [each option](./add-an-option.md) instead.

### From the command line

Run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:option-group Demo/Example:demoExample \
  --title="Example" --description="Settings for the Example add-on." \
  --icon=fa-chart-bar --order=2000
```

The output includes `Option group 'demoExample' created.`

## Check that it worked

Go to **Setup > Options**. The group is in the list. Selecting it opens the group's own page at `admin.php?options/groups/demoExample/`, which has an **Add option** button and stays empty until you add an option.

Administrators don't see the group while your add-on is disabled.

## Undo the change

:::danger
Deleting a group also deletes every option that isn't in another group, with the value set for it. This can't be undone.
:::

Go to **Setup > Options**, select **Edit** beside the group, then select **Delete** and confirm.

## Related

- [Add an option](./add-an-option.md): the next step
- [Options by group](../../../manual/reference/options/index.md): the groups XenForo already has
- [Find an add-on's options](../../../manual/running/system/add-ons/find-an-add-ons-options.md): how administrators reach them
