---
title: View the admin log
description: See which administrator did what in the admin control panel, when, and from which IP address.
type: how-to
covers:
  - acp-task:XF:view-the-admin-log
  - acp-navigation:XF:adminLog
  - route:XF:admin:logs/admin
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The admin log records what each [administrator](../../../concepts/groups-and-permissions/administrators.md) does in the admin control panel. Look here when a setting has changed and you want to know who changed it, or if you think someone else has used an administrator's account.

Only a super administrator, an administrator with access to everything, can open it. Other administrators with the **View logs** permission see it in the menu, but get a message that starts "You must be a super administrator to access this page."

## Steps

1. In the admin control panel, go to **Logs > Users > Admin log**. The newest entries come first.
2. To see one administrator's entries, choose their name in **Filter by user**, then select **Filter**.
3. Find the entry by its **Date / time**. **Action** is the control panel address that the administrator sent a form to. For example, `options/update` means they saved some options.
4. Select the **Action** to open the entry. **Request state** shows what they submitted.

:::warning
XenForo replaces some passwords in **Request state** with asterisks, but not all of them, and shows other values in full. They can include members' personal details, or passwords and keys for other services. Check an entry before you share it.
:::

## What an entry tells you

An entry means that a form was submitted, not that the change was accepted. A form that XenForo refused, for example because a field was empty, is recorded too. So are some searches and filters.

Opening a page isn't recorded, so the log can't show what an administrator only looked at. It also shows the values they submitted, not the earlier ones. For a member's account, the [user change log](./view-the-user-change-log.md) shows both.

**IP address** is the network address the administrator connected from. An address you don't recognize isn't proof that someone else used the account, because a person's address changes when they travel or switch networks. If you do suspect that, [change the account's password](../../members/users/change-a-members-password.md).

## How long entries are kept

XenForo deletes entries after 60 days. On a self-hosted board, you can change this with `adminLogLength` in [`config.php`](../../../installing/config/admin-api-and-payments.md). If you lower it, the entries beyond the new limit are permanently deleted within a day.

:::note[XenForo Cloud]
On XenForo Cloud, you can't edit `config.php`, so you can't change how long entries are kept.
:::

## Related

- [View the moderator log](./view-the-moderator-log.md): what moderators did on the board itself
- [Set an administrator's permissions](../../members/staff/set-administrator-permissions.md): limit what an administrator can do, or remove their access
- [Search the logs](./search-the-logs.md)
