---
title: Change a member's password
description: Set a new password for a member, email them a reset link, or lock the account until they choose a new one.
type: how-to
covers:
  - acp-task:XF:change-a-users-password
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

You can replace a member's password, or make them choose a new one, from the admin control panel. Do this when a member can't get in by themselves, or when you think someone else knows their password. You can't see the password a member has now. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- If the member's password is right but they can't pass [two-step verification](../../../concepts/members/two-step-verification.md), the second check at login, [turn it off](./turn-off-two-step-verification.md) instead. A new password doesn't turn it off.
- Only a super administrator can edit another super administrator, and has to enter their own password in **Your password** at the top of the form.

## Steps

Choose the form that fits:

- [Email a reset link](#email-a-reset-link) if the member can read their email.
- [Set a new password yourself](#set-a-new-password-yourself) if they can't.
- [Lock the account](#lock-the-account) if they can log in, but need to change their password.

The first two log the member out on every device, and remove any [security lock](../../../concepts/members/security-locks.md) on the account.

### Email a reset link

1. In the admin control panel, [find the member](./find-a-member.md) and open their account.
2. Check that **Email** is an address the member can read. Someone who got into the account may have changed it.
3. Under **Password**, select **Send password reset**.
4. Select **Save**. The old password stops working at once, and XenForo emails the member a link that works for 12 hours.

If the link runs out, the member can [ask for another](../../../using/account/reset-your-password.md) from the board's login page.

### Set a new password yourself

1. Find the member and open their account.
2. Under **Password**, select **Set new password:** and enter one. XenForo doesn't check how strong it is.
3. Select **Save**.
4. Give the member the password. XenForo doesn't tell them that it changed. Ask them to [change it](../../../using/account/change-your-password.md) once they're in.

### Lock the account

1. Find the member and open their account.
2. Leave **Password** on **Do not change**. Changing the password at the same time would remove the lock.
3. Set **Security lock** to one of these:
   - **Locked: User must change password**: the member enters their old password, then a new one.
   - **Locked: User must reset password**: the member has to follow a link sent to their email address. Use this one if someone else may have the password, and check **Email** first.
4. Select **Save**.

The member can't use the board until they have a new password. You can't lock your own account.

## Check that it worked

The **Search for users** page opens with **Changes saved** at the top. Below that message is a link made of **Edit**, the member's name and **again**. Select it to open the account again, then select the **Change log** tab. The latest entry shows a change to **Password** or **Security lock**.

## Undo the change

You can't bring back the old password. If you changed it by mistake, tell the member, and set another password or send a reset link. To remove a lock, set **Security lock** to **None** and save. The member's existing password then works as before.

## Related

- [Respond to a required password change](../../../using/account/required-password-change.md): what a locked member does
- [Edit a member](./edit-a-member.md)
- [Batch update members](./batch-update-members.md): lock many accounts at once
- [An account is locked after failed logins](../../../troubleshooting/access/account-locked.md)
