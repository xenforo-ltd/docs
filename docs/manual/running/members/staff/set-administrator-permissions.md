---
title: Set an administrator's permissions
description: Choose which parts of the admin control panel an administrator can use, or remove their access.
type: how-to
covers:
  - acp-task:XF:set-administrator-permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Admin permissions decide which parts of the [admin control panel](../../system/admin-control-panel/index.md) an [administrator](../../../concepts/groups-and-permissions/administrators.md) can use. Change them when someone's job changes, or when a page they need is missing from their menu. Only a super administrator, an administrator with every permission, can do this.

## Before you start

- Have your own password ready. XenForo asks for it before it saves the change.
- Note which permissions are selected now, in case you want to go back. There's no button to restore them.

## Steps

You can change what someone can do, or stop them being an administrator.

### Change what an administrator can do

1. In the admin control panel, go to **Groups & permissions > Staff > Administrators**.
2. Select the administrator's name.
3. Enter your own password in **Your password**.
4. In **Administrator type**, select **Regular administrator**. A super administrator has every permission, so the **Permissions** list applies only to regular administrators. You can't change yourself from a super administrator to a regular one.
5. Under **Permissions**, select each area they need and clear the rest. [Permissions for common jobs](#permissions-for-common-jobs) suggests some combinations.
6. Select **Save**.

:::note[XenForo Cloud]
On XenForo Cloud, the list also has **Cloud: Access file manager** and **Cloud: Manage backups**. See [XenForo Cloud administrator permissions](../../../xenforo-cloud/cloud-administrator-permissions.md).
:::

### Remove an administrator

This takes away access to the control panel. The person keeps their account, their posts and any [moderator](../../../moderating/concepts/moderators.md) role.

1. Go to **Groups & permissions > Staff > Administrators**.
2. Select the delete icon next to the administrator.
3. Enter your own password in **Your password**, then select **Delete**.

XenForo also takes them out of the user groups selected in **Add user to user groups** on their administrator record. You can't remove yourself: another super administrator has to do it.

## Permissions for common jobs

| Job | Permissions to select |
| --- | --- |
| Look after the forums | **Manage nodes**, **Manage threads and posts** |
| Look after members | **Manage users and moderators**, **Manage bans**, **Manage warnings** |
| Change how the board looks | **Manage styles, style properties, and templates**, **Manage widgets**, **Manage navigation**, **Manage advertising** |
| Translate or reword the board | **Manage languages and phrases** |
| Change the board's settings | **Manage options** |
| Look into problems | **View logs**, **Perform checks and tests**, **Rebuild caches** |

**Manage users and moderators** and **Manage user groups** reach further than they sound: with them, an administrator can change what other people, and they themselves, can do on the board. Give them only to someone you'd trust with all of it.

[Add-ons](../../../concepts/board/add-ons.md) can put their own permissions in the list. After you install one, check whether your regular administrators need them.

## Check that it worked

Open the administrator's record again to see the permissions that were saved. The next time they load a page in the control panel, their menu changes to match. If they're no longer an administrator, their name isn't in the list.

## Undo the change

Follow the same steps and select the permissions they had before. To bring back someone you removed, [add them again](./add-an-administrator.md) and choose their permissions again.

## Related

- [Administrators and admin permissions](../../../concepts/groups-and-permissions/administrators.md): what only a super administrator can do
- [Admin control panel pages](../../../reference/admin-control-panel-pages.md): what's in each menu
- [View the admin log](../../system/logs-and-maintenance/view-the-admin-log.md)
- [Edit or remove a moderator](./edit-or-remove-a-moderator.md): the separate permissions for moderating
