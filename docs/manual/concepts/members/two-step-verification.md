---
title: Two-step verification
description: How two-step verification protects accounts, the methods members can use, and what happens when one is lost.
type: explanation
covers:
  - concept:XF:two-step-verification
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Two-step verification asks a member for a second proof of who they are when they log in, after their password. Someone who has guessed or stolen the password still can't get in without it. You may know it as two-factor authentication, or 2FA. Each member can turn it on for their own account, and administrators can require it.

## The methods

A member can set up more than one method and choose between them each time they log in.

| Method | How it works |
| --- | --- |
| **Passkeys** | The member confirms with their device's fingerprint, face or screen lock, or with a hardware key. |
| **Verification code via app** | An authenticator app on the member's phone shows a code that keeps changing. |
| **Email confirmation** | XenForo emails a six-digit code, which works for 15 minutes. |
| **Backup codes** | Ten codes, each usable once, for when the other methods aren't available. |

Email confirmation is the weakest of these, because someone who can read the member's email can also use it to reset their password. XenForo itself recommends the other methods over it.

There is also **Verification via Authy app**, which appears only if an administrator has entered an Authy API key. XenForo marks it as deprecated, which means it may be removed or stop working, so don't choose it for a new setup.

A member needs a confirmed email address before they can turn on two-step verification. For the email method, their account must also be in the **Valid** [user state](./user-states.md).

## Passkeys

Passkeys do two jobs. A member who adds one can use it to log in without a password at all, and XenForo then skips the second step, because using the passkey already proves they have the device.

Adding a passkey also turns on two-step verification for the account. From then on, logging in with the password needs a second step too.

## Trusted devices

At the second step, the member can select **Trust this device for 30 days**. For about 30 days, logging in on that device needs only the password. Logging in with a passkey trusts the device in the same way. Members can [stop trusting devices](../../using/account/trusted-devices.md) at any time.

The second step also applies when a member logs in with a [connected account](./connected-accounts.md), such as Google.

## When it's required

There are two ways to make members use two-step verification, both covered in [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md):

- The **Require two-step verification** [permission](../groups-and-permissions/permissions.md), given to a [user group](../groups-and-permissions/user-groups.md). Until its members turn on two-step verification, they see a message asking them to in place of almost every page of the board. Their account pages still work, so that they can set it up.
- The **Require two-step verification to access the admin control panel** [option](../board/options.md), which applies to every administrator.

Administrators and moderators can do the most damage if someone else gets into their accounts, so start with them.

## When a member loses access

A member who loses their phone still has these ways in:

- **Another method** they've set up. All of them are offered at the second step.
- **A trusted device**, which asks only for the password.
- **A backup code.** XenForo creates the codes automatically with the member's first method and asks them to save them somewhere safe. It emails the member each time one is used, and creates ten more when the last is gone.
- **An administrator**, who can [turn off two-step verification](../../running/members/users/turn-off-two-step-verification.md) for the account, with the **Manage users and moderators** admin permission. This removes the member's methods, backup codes and trusted devices, so they need to set it up again. It doesn't delete their passkeys, which still log them in without a password.

Resetting a forgotten password doesn't help, because XenForo still asks for the second step afterwards. If a reset skipped that step, anyone who could read the member's email could get in with a password reset alone.

Before you turn it off for someone, make sure the request really comes from the member. Asking an administrator to remove the second step is also what an intruder who has the password would do.

## Related

- [Set up two-step verification](../../using/account/two-step-verification.md): the steps for a member
- [Use two-step verification backup codes](../../using/account/backup-codes.md)
- [Log in with a passkey](../../using/account/passkeys.md)
- [Configure two-step verification methods](../../running/members/registration-and-login/configure-two-step-verification-methods.md)
- [Two-step verification locks out an admin](../../troubleshooting/access/admin-locked-out-two-step.md)
