---
title: Require two-step verification
description: Make administrators, or the members of chosen user groups, set up two-step verification before they can continue.
type: how-to
covers:
  - acp-task:XF:require-two-step-verification
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

[Two-step verification](../../../concepts/members/two-step-verification.md) asks for a second proof of identity after the password, so a stolen password isn't enough to get into an account. Members choose whether to use it unless you require it. As an administrator, you can require it for the admin control panel, for chosen [user groups](../../../concepts/groups-and-permissions/user-groups.md), or both. For the admin control panel, you need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md). For user groups, you need **Manage user groups**. Start with administrators and moderators, whose accounts can do the most damage in the wrong hands.

## Before you start

- [Set up two-step verification](../../../using/account/two-step-verification.md) on your own account first, and save your backup codes.
- Tell the people affected. They need a confirmed email address to set it up.

## Steps

### Require it for the admin control panel

This applies to every administrator.

1. In the admin control panel, go to **Setup > Options > Admin control panel**.
2. Select **Require two-step verification to access the admin control panel**.
3. Select **Save**.

Administrators who are already logged in to the control panel aren't affected until their next login. Anyone who hasn't set up two-step verification then sees "You must enable two-step verification to access the control panel." The message links to the page on the board where they can set it up.

### Require it for a user group

1. In the admin control panel, go to **Groups & permissions > Permissions > User group permissions**.
2. Select the group, such as **Moderating**. To require it for everyone, select **Registered**. Don't select **Unregistered / Unconfirmed**: new members have that group's permissions until they confirm their email address, and they can't set up two-step verification before then.
3. Under **General permissions**, set the **Require two-step verification** [permission](../../../concepts/groups-and-permissions/permissions.md) to **Yes**.
4. Select **Save**.

Members of the group who haven't set it up see "You must enable two-step verification to continue." in place of almost every page of the board, until they do. Administrators in the group also need it for the admin control panel.

## Check that it worked

Log in with an account that hasn't set up two-step verification: an administrator's in the admin control panel, or a group member's on the board. You should see the message quoted under [Steps](#steps).

## Undo the change

Clear the option, or set the permission back to **No**. Members who set up two-step verification keep it until they turn it off themselves.

## Related

- [Two-step verification locks out an admin](../../../troubleshooting/access/admin-locked-out-two-step.md)
- [Turn off two-step for a member](../users/turn-off-two-step-verification.md): help someone who has lost their phone
- [Configure two-step verification methods](./configure-two-step-verification-methods.md)
- [Set user group permissions](../groups-and-permissions/set-user-group-permissions.md)
