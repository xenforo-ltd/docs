---
title: Add an administrator
description: Give a member access to the admin control panel, with every permission or only the ones you choose.
type: how-to
covers:
  - acp-task:XF:add-an-administrator
  - acp-navigation:XF:admins
  - route:XF:admin:admins
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An [administrator](../../../concepts/groups-and-permissions/administrators.md) is a member who can use the [admin control panel](../../system/admin-control-panel/index.md), where the board is set up and run. Add one when someone else needs to change settings, forums, accounts or the board's appearance. Only a super administrator, an administrator with every permission, can do this. If the person only needs to deal with what members post, [make them a moderator](./index.md) instead.

## Before you start

- The person needs an account on your board. If they don't have one, ask them to register or [create it for them](../users/create-a-member.md).
- Have your own password ready. XenForo asks for it before it saves the change.

## Steps

1. In the admin control panel, go to **Groups & permissions > Staff > Administrators**.
2. Select **Add administrator**.
3. Enter your own password in **Your password**.
4. In **User**, enter the member's username. If they log in through another service, such as Google (a [connected account](../../../concepts/members/connected-accounts.md)), and have no password on your board, a message says that XenForo will email them a password reset. They need a password or a [passkey](../../../using/account/passkeys.md) to log in to the control panel.
5. In **Add user to user groups**, you can select [user groups](../../../concepts/groups-and-permissions/user-groups.md) to put them in for as long as they're an administrator, such as **Administrative**. This is optional: the groups change what they can do on the board, not in the control panel.
6. Select **Show advanced control panel options** if they should see the less common settings. If they have the **Manage options** permission, they can [change this themselves](../../system/admin-control-panel/show-advanced-options.md) later.
7. In **Administrator type**, choose one:
   - **Regular administrator** can use only the areas you select under **Permissions**. To decide what to select, see [Set an administrator's permissions](./set-administrator-permissions.md).
   - **Super administrator** can use everything, and can add, change and remove other administrators, including you.
8. Select **Save**.

## Check that it worked

The member is in the **Administrators** list, with "Super administrator" next to the name if you chose that type. When they next open the board, they see an **Admin** link at the top of the page. It opens the control panel, where they [log in](../../system/admin-control-panel/log-in.md).

The role gives them no [moderation tools](../../../moderating/concepts/moderators.md), and doesn't show them publicly as staff. For that, [edit the member](../users/edit-a-member.md) and select **Display user as staff**.

## Undo the change

[Remove the administrator](./set-administrator-permissions.md#remove-an-administrator). Their account stays, as an ordinary member.

## Related

- [Require two-step verification](../registration-and-login/require-two-step-verification.md): protect the control panel with a second check at login
- [Add a super moderator](./add-a-super-moderator.md)
- [View the admin log](../../system/logs-and-maintenance/view-the-admin-log.md): see what each administrator has done
