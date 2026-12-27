---
title: Options and permissions
description: Add options, option groups, permissions and admin permissions to an add-on.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Options and permissions let administrators control your add-on without editing code. An [option](../../../manual/concepts/board/options.md) is a setting for the whole board. A [permission](../../../manual/concepts/groups-and-permissions/permissions.md) is granted to [user groups](../../../manual/concepts/groups-and-permissions/user-groups.md) and members, and an [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md) is granted to administrators. This section is for add-on developers who need to add any of them.

## Which one to use

The question is who the answer varies for:

| If the setting | Add | Example |
| --- | --- | --- |
| is the same for everyone on the board | an option | How many reports to list on a page |
| depends on who is using the board | a permission | Who can view reports |
| depends on who is using the board, and on where they are | a permission with per-content support | Who can view reports in one category |
| decides which administrators can use a page in the admin control panel | an admin permission | Who can manage reports |

An add-on often combines them. For example, an option can turn a feature on for the board, while a permission decides which user groups can use it.

## Where definitions are stored

You define options and permissions on a board in [development mode](../../concepts/add-ons/development-mode.md). XenForo saves each definition to the database and writes it to your add-on's [development output](../../concepts/add-ons/development-output.md), so you can keep it in version control. [Building a release](../add-ons/build-a-release.md) packages the definitions with your add-on, and installing the add-on creates them on the administrator's board.

You ship the definition, and the administrator owns the value. A new option starts at the default you give it. A new permission starts as **No** for every user group, so nobody has it until an administrator, or your add-on's [Setup class](../add-ons/write-a-setup-class.md), grants it.

## Options

- [Add an option](./add-an-option.md): define a setting and read its value
- [Add an option group](./add-an-option-group.md): give your options their own page
- [Write option callbacks](./write-option-callbacks.md): build a custom control, or check a value before it's saved

## Permissions

- [Add a permission](./add-a-permission.md): define a permission and check it
- [Add a permission interface group](./add-a-permission-interface-group.md): put your permissions under their own heading
- [Add per-content permissions](./add-content-permissions.md): let administrators set permissions for each category
- [Add an admin permission](./add-an-admin-permission.md): restrict your pages in the admin control panel

## Related

- [Permissions from code](../../concepts/systems/permissions.md): how XenForo works out and stores a member's permissions
- [Add a control panel page](../controllers-and-routes/add-a-control-panel-page.md): when a setting needs more than an option
- [Generate code with xf-make](../development-tools/generate-code-with-xf-make.md): the commands these guides use
