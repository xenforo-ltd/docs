---
title: Add a permission
description: Define a yes or no permission, or a numeric limit, that administrators grant to members, and check it in code.
type: how-to
covers:
  - extension-point:XF:permission
  - acp-navigation:XF:permissionDefinitions
  - route:XF:admin:permission-definitions
  - route:XF:admin:permission-definitions/permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A [permission](../../../manual/concepts/groups-and-permissions/permissions.md) decides which [user groups](../../../manual/concepts/groups-and-permissions/user-groups.md) and members can do something, such as view a page your add-on provides. As an add-on developer, you define the permission and check it in your code, and administrators choose who has it. To restrict a page in the admin control panel, [add an admin permission](./add-an-admin-permission.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- Choose the type. A **Flag** is a yes or no answer. An **Integer** is a limit, such as a maximum number of items, and can be unlimited.
- Choose the interface group: the heading the permission is listed under. To give your permissions their own heading, [add a permission interface group](./add-a-permission-interface-group.md) first. The examples use an interface group with the ID `demoExamplePermissions`.
- To check the result, you need the **Manage user groups** admin permission.

## Steps

Add the permission in the admin control panel or from the command line, then check it in your code.

### In the admin control panel

1. Go to **Development > Permissions > Permission definitions**.
2. Select **Add permission**.
3. In **Permission group**, enter an ID that all your add-on's permissions share, such as `demoExample`. It keeps your permission IDs apart from other add-ons'. You don't have to create it first.
4. In **Permission ID**, enter an ID that's unique within that group, such as `viewReports`. Both IDs can have up to 25 letters, numbers and underscores.
5. Enter a **Title**, which administrators see.
6. If the permission makes sense only for someone who has another one, enter that permission's ID in **Depends on permission ID**. It must be in the same permission group. Someone who doesn't have that permission is refused this one too.
7. Choose a **Permission type**.
8. Choose an **Interface group** and a **Display order**.
9. In **Add-on**, select your add-on.
10. Select **Save**.

### From the command line

Run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:permission Demo/Example:demoExample viewReports \
  --title="View reports" --type=flag \
  --interface-group=demoExamplePermissions --order=10
```

The output includes `Permission 'demoExample:viewReports' created.`

### Check the permission in code

Call `hasPermission()` on the [visitor](../../concepts/architecture/visitor.md), the user making the request, with the permission group and the permission ID. In a controller:

```php
public function actionReports()
{
    if (!\XF::visitor()->hasPermission('demoExample', 'viewReports'))
    {
        return $this->noPermission();
    }

    // ...
}
```

A flag returns `true` or `false`. An integer permission returns the limit, where `-1` means unlimited:

```php
$maxReports = \XF::visitor()->hasPermission('demoExample', 'maxReports');
$canAddMore = ($maxReports == -1 || $reportCount < $maxReports);
```

In a template, use the check to hide a control that the visitor can't use:

```html
<xf:if is="$xf.visitor.hasPermission('demoExample', 'viewReports')">...</xf:if>
```

Hiding the control doesn't protect the page, so check the permission in the controller as well.

### Grant the permission when your add-on is installed

A flag starts as **No** for every user group, and an integer as 0. To start with something more useful, copy an existing permission in your [Setup class](../add-ons/write-a-setup-class.md):

```php
public function postInstall(array &$stateChanges)
{
    $this->applyGlobalPermission('demoExample', 'viewReports', 'general', 'viewNode');
    $this->applyGlobalPermissionInt('demoExample', 'maxReports', 10, 'general', 'viewNode');

    $this->app->jobManager()->enqueueUnique(
        'permissionRebuild',
        \XF\Job\PermissionRebuild::class,
        [],
        false
    );
}
```

This grants your permissions to every user group and member whose **View node** permission is **Yes**. The [job](../../concepts/data/job-queue.md) applies the change to members' stored permissions.

## Check that it worked

1. Go to **Groups & permissions > Permissions > User group permissions** and select a user group. Your permission is listed under its interface group.
2. Set it to **Yes** and select **Save**.
3. Open your page as a member of that group, then as a member whose user groups all have it set to **No**. Only the first can see it.

If the result isn't what you expect, [analyze the member's permissions](../../../manual/running/members/groups-and-permissions/analyze-permissions.md).

## Undo the change

Remove the checks from your code first. For a permission that doesn't exist, `hasPermission()` returns `false`, so a check left behind refuses everyone.

:::danger
Deleting a permission also deletes the values set for it for every user group and member. This can't be undone.
:::

Go to **Development > Permissions > Permission definitions**, select the permission, then select **Delete** and confirm.

## Related

- [Add a permission interface group](./add-a-permission-interface-group.md)
- [Add per-content permissions](./add-content-permissions.md): let the value differ between categories
- [Permission values: Yes, No and Never](../../../manual/concepts/groups-and-permissions/permission-values.md): how a member's user groups combine
- [Permissions from code](../../concepts/systems/permissions.md)
- [Security in add-ons](../../concepts/architecture/security.md)
