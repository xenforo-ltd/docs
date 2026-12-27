---
title: Add an admin permission
description: Limit your add-on's admin control panel pages to chosen administrators, in the controller and the navigation.
type: how-to
covers:
  - extension-point:XF:admin-permission
  - acp-navigation:XF:adminPermissions
  - route:XF:admin:admin-permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md) decides which administrators can use a part of the admin control panel, such as **Manage options**. As an add-on developer, add one when your add-on has its own pages there, so that a board can give them to some administrators and not others. Super administrators always have every admin permission.

If your page belongs to something XenForo already manages, you can require an existing admin permission instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- [Add a control panel page](../controllers-and-routes/add-a-control-panel-page.md), or have one to protect.
- To check the result, you need a second administrator account that isn't a super administrator. See [Add an administrator](../../../manual/running/members/staff/add-an-administrator.md).

## Steps

Add the permission in the admin control panel or from the command line, then require it.

### In the admin control panel

1. Go to **Development > Permissions > Administrator permissions**.
2. Select **Add admin permission**.
3. In **Permission ID**, enter an ID of up to 25 letters, numbers and underscores, such as `demoExample`. IDs are shared by every add-on on the board, so make yours unique.
4. Enter a **Title**. XenForo's own start with a verb, such as "Manage nodes".
5. Enter a **Display order**.
6. In **Add-on**, select your add-on.
7. Select **Save**.

### From the command line

Run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:admin-permission Demo/Example:demoExample --title="Manage example reports"
```

The output includes `Admin permission 'demoExample' created.`

### Require the permission

1. In each admin controller, call `assertAdminPermission()` before any action runs. An administrator without the permission gets an error page.

   ```php
   <?php

   namespace Demo\Example\Admin\Controller;

   use XF\Admin\Controller\AbstractController;
   use XF\Mvc\ParameterBag;

   class ReportController extends AbstractController
   {
       protected function preDispatchController($action, ParameterBag $params)
       {
           $this->assertAdminPermission('demoExample');
       }
   }
   ```

   To protect only some actions, call it at the start of those actions instead.

2. Go to **Development > Navigation > Admin navigation** and select your page's entry.

3. In **Required admin permission**, select your permission, then select **Save**. The entry is now hidden from administrators who don't have the permission. This hides only the link, so the check in the controller is still needed.

To check the permission elsewhere, use `\XF::visitor()->hasAdminPermission('demoExample')`, or `$xf.visitor.hasAdminPermission('demoExample')` in a template. For someone who isn't an administrator, it returns `false`.

## Check that it worked

1. Log in to the admin control panel as the second administrator. The navigation entry is missing, and opening the page's URL shows an error.
2. As a super administrator, go to **Groups & permissions > Staff > Administrators**, and select the second administrator. Enter your own password in **Your password**, select your permission under **Permissions**, then select **Save**.
3. As the second administrator, reload the admin control panel. The entry is there, and the page opens.

## Undo the change

Clear **Required admin permission** on the navigation entry, and remove the checks from your controllers. A check left behind refuses everyone except super administrators.

:::danger
Deleting an admin permission also takes it away from every administrator who has it. This can't be undone.
:::

Go to **Development > Permissions > Administrator permissions**, select the permission, then select **Delete** and confirm.

## Related

- [Set an administrator's permissions](../../../manual/running/members/staff/set-administrator-permissions.md)
- [Add a permission](./add-a-permission.md): for what members can do on the board
- [Security in add-ons](../../concepts/architecture/security.md)
