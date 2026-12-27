---
title: Account security locks
description: What it means when a member must change or reset their password, and how to choose between the two locks.
type: explanation
covers:
  - concept:XF:security-lock
replaces:
  - /manual/users/user-security
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A security lock stops a member from using the board until they have a new password. An administrator sets it, usually because someone else may know the member's password or may have got into the account. XenForo never sets a security lock on its own.

The lock is the **Security lock** field on a member's account in the admin control panel, and changing it needs the **Manage users and moderators** admin permission. It has three values: **None**, **Locked: User must change password** and **Locked: User must reset password**. The two locks differ in how the member proves who they are.

## User must change password

The next time the member opens a page on the board, XenForo sends them to their **Password and security** page, which says "In order to keep your account secure, we require you to change your password before you can continue using the site." They enter their existing password, then a new one.

This lock only asks for the existing password, so anyone who knows it can pass. It also accepts the same password again as the new one. Use it when you want a member to choose a better password and have no reason to think anyone else is in the account.

## User must reset password

The next time the member opens a page, XenForo emails a link to the address on their account and shows a message telling them to follow it. The link works for 12 hours. If they come back to the board without having used it, the message offers to send another. The page the link opens asks for a new password, which must be different from the old one.

Knowing the old password isn't enough here: the person must be able to read the member's email. That makes this the right lock when you suspect unauthorized access.

It also means the email address has to be right. Before you set this lock, check that the address on the account is still the member's own, because an intruder may have changed it. If the account has no email address, the member can't get past the lock without your help.

## What a locked account can do

The lock applies from the member's next page, even if they're already logged in, and covers nearly every page of the board. It doesn't change their [user state](./user-states.md) or [permissions](../groups-and-permissions/permissions.md), so everything is as it was when the lock ends.

A locked administrator also can't use the admin control panel, which says "Your account is currently security locked." They need to go to the board and set their new password there first. You can't lock your own account, and locking many members at once with a [batch update](../../running/members/users/batch-update-members.md) skips administrators.

## How a lock ends

A lock ends as soon as the account's password changes, whoever changes it. That includes the member using the forgotten password link, and an administrator [setting a new password](../../running/members/users/change-a-members-password.md) for them. An administrator can also set **Security lock** back to **None**, which leaves the password as it was.

## When it isn't a security lock

"Your account has temporarily been locked due to failed login attempts." is a different thing. XenForo shows it by itself after too many wrong passwords, and it passes with time. See [An account is locked after failed logins](../../troubleshooting/access/account-locked.md).

## Related

- [Edit a member](../../running/members/users/edit-a-member.md): where you set or remove a lock
- [Respond to a required password change](../../using/account/required-password-change.md): what to tell a locked member
- [Two-step verification](./two-step-verification.md): protects an account even when someone has its password
- [Find a member](../../running/members/users/find-a-member.md): you can search for locked accounts
