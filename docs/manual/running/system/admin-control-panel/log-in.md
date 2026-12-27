---
title: Log in to the admin control panel
description: Open the admin control panel at admin.php and log in, including the password confirmation and two-step check it can ask for.
type: how-to
covers:
  - acp-task:XF:log-in-to-the-admin-control-panel
  - route:XF:admin:login
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The [admin control panel](./index.md) is where a [board](../../../concepts/board/index.md) is set up and run. It has a login of its own: you use the same username and password as on the board, but being logged in to the board isn't enough. Only [administrators](../../../concepts/groups-and-permissions/administrators.md) can log in to it.

## Before you start

- If you aren't an administrator, ask a super administrator (one who can do everything in the admin control panel) to [make you one](../../members/staff/add-an-administrator.md).
- Your board may require administrators to use [two-step verification](../../../concepts/members/two-step-verification.md), which asks for a second proof of identity. [Set it up](../../../using/account/two-step-verification.md) on the board first.

## Steps

1. Open `admin.php` in your board's address, such as `https://example.com/community/admin.php`. If you're logged in to the board, you can select **Admin** in the bar at the very top of the page instead.
2. Enter your **Username or email** and your **Password**.
3. Select **Administrator login**.
4. If the page says "Two-step verification required", choose a method from the tabs and follow its instructions, such as entering a code from your phone. On a device that only you use, you can select **Trust this device for 30 days** to skip this step next time. Select **Confirm**.

### Log in with a passkey

A [passkey](../../../using/account/passkeys.md) lets you log in with your fingerprint, face or device PIN. If you've added one to your account, select **Passkey login** in place of steps 2 to 4. The button appears only if your board's address starts with `https://`.

### Confirm your password again

Some pages, such as **Setup > Service providers > API keys**, ask for your password if it's more than 30 minutes since you last entered it. Enter it and select **Confirm**, or use **Passkey** if you have one.

## Check that it worked

The page you asked for opens, normally the [dashboard](./read-the-dashboard.md), with a menu of sections on the left. If you weren't logged in to the board, you are now.

If you see a message instead:

| Message | What to do |
| --- | --- |
| "Your account does not have admin privileges." | You entered the right details, but you're not an administrator. Ask a super administrator to add you. |
| "You must enable two-step verification to access the control panel." | Follow the link in the message to set it up, then log in again. If you can't, see [Two-step verification locks out an admin](../../../troubleshooting/access/admin-locked-out-two-step.md). |
| "Your account has temporarily been locked due to failed login attempts." | See [An account is locked after failed logins](../../../troubleshooting/access/account-locked.md). |

If you've forgotten your password, [reset it on the board](../../../using/account/reset-your-password.md). That page also covers what to do if you're the only administrator and the reset email doesn't arrive.

## Undo the change

Select **Log out** at the bottom of any page in the admin control panel. You stay logged in to the board, so on a shared computer, log out there too.

XenForo also logs you out of the admin control panel after four hours without a page of it open.

## Related

- [Use the admin control panel](./index.md): what's in each section
- [Require two-step verification](../../members/registration-and-login/require-two-step-verification.md): protect every administrator's login
- [You can't log in or stay logged in](../../../troubleshooting/access/cannot-stay-logged-in.md)
