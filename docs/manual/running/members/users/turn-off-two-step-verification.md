---
title: Turn off two-step for a member
description: Remove two-step verification from the account of a member who has lost their phone or backup codes and can't log in.
type: how-to
covers:
  - acp-task:XF:disable-a-users-two-step-verification
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

[Two-step verification](../../../concepts/members/two-step-verification.md) asks a member for a second proof of who they are when they log in, such as a code from their phone. If a member has lost every way to give that proof, an administrator can turn it off, so that their password is enough again. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md). Only a super administrator can do this for another super administrator.

If you're the one locked out, see [Two-step verification locks out an admin](../../../troubleshooting/access/admin-locked-out-two-step.md) instead.

## Before you start

- Make sure the request really comes from the member. Someone who has stolen the password would ask for the same thing.
- Ask whether they still have a [backup code](../../../using/account/backup-codes.md) or a device they've told the board to trust. Either one lets them log in without your help.

## Steps

1. In the admin control panel, go to **Users > Search for users**, [find the member](./find-a-member.md) and open their account.
2. On the **User details** tab, find **Two-step verification**. It says **Enabled** or **Disabled**. If it says **Disabled**, there's nothing to turn off.
3. Select the **Disable two-step verification** checkbox.
4. If the member is a super administrator, enter your own password in **Your password** at the top of the page.
5. Select **Save**.

This removes the member's verification methods, their backup codes and their list of trusted devices. It doesn't remove their [passkeys](../../../using/account/passkeys.md), which still log them in without a password. If someone else may have been in the account, ask the member to delete any passkey they don't recognize, and [change their password](./change-a-members-password.md).

## Check that it worked

XenForo goes back to the search page and shows "Changes saved". Select the link below that message to open the member again. **Two-step verification** now says **Disabled**, and the member can log in with only their password.

## Undo the change

You can't turn two-step verification on for someone else, or bring back their old methods. Ask the member to [set it up again](../../../using/account/two-step-verification.md) as soon as they've logged in. If your board [requires it](../registration-and-login/require-two-step-verification.md) for them, XenForo asks them to.

## Related

- [Change a member's password](./change-a-members-password.md)
- [You can't log in or stay logged in](../../../troubleshooting/access/cannot-stay-logged-in.md): when two-step verification isn't the cause
