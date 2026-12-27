---
title: You don't have permission to upgrade
description: Give an administrator access to upgrade checks and one-click upgrades, or log in to the browser upgrader with an administrator account.
type: troubleshooting
covers:
  - troubleshooting:XF:no-upgrade-permission
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You're trying to upgrade XenForo, and the [admin control panel](../../running/system/admin-control-panel/index.md) says "You do not have permission to view this page or perform this action.", has no **Check for upgrades** entry, or the [browser upgrader](../../installing/upgrade/upgrade-in-browser.md) at `<board-url>/install/` turns your account away. [Administrators](../../concepts/groups-and-permissions/administrators.md) have individual permissions, so one administrator can be able to upgrade while another can't.

## Before you start

You need a super administrator to change an administrator's permissions. Super administrators have every administrator permission.

## Give the administrator permission to upgrade

This is the cause if you can log in to the admin control panel but can't check for upgrades or start a one-click upgrade there. A super administrator does these steps.

1. In the admin control panel, go to **Groups & permissions > Staff > Administrators**.
2. Select the administrator.
3. Enter your own password in **Your password**.
4. Under **Permissions**, select **Upgrade XenForo** and **Perform checks and tests**. The menu entry needs both.
5. Select **Save**.

The administrator can now open **Tools > Checks and tests > Check for upgrades**.

To undo the fix, clear the permissions you selected and save again.

## Log in to the browser upgrader as an administrator

If the browser upgrader says "Your account does not have admin privileges.", you logged in with an account that isn't an administrator.

1. Open `<board-url>/install/`.
2. Log in with the name or email address and password of an administrator account.

The upgrade system shows the upgrade, or says that your board is up to date. If none of your accounts is an administrator, ask a super administrator to [add you as one](../../running/members/staff/add-an-administrator.md). Logging in doesn't start the upgrade. To undo adding an administrator, remove that access again.

## If none of these fixed it

Note the exact message, the address of the page that showed it and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Set an administrator's permissions](../../running/members/staff/set-administrator-permissions.md)
- [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md)
- [Upgrade XenForo with one click](../../installing/upgrade/upgrade-with-one-click.md)
