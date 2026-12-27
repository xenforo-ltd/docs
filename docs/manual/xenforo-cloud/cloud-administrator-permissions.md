---
title: XenForo Cloud administrator permissions
description: "The permissions Cloud: Access file manager and Cloud: Manage backups control which administrators can use these tools."
type: explanation
covers:
  - concept:XF:cloud-admin-permissions
  - acp-navigation:XF:admins
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [board](../concepts/board/index.md) on XenForo Cloud, XenForo's hosted service, has two admin permissions that other boards don't have. They decide which [administrators](../concepts/groups-and-permissions/administrators.md) can use the file manager and work with backups. Only a super administrator, an administrator with every permission, can give them to someone else.

## The Administrators page

You choose each administrator's permissions at **Groups & permissions > Staff > Administrators**, which lists everyone who can use the [admin control panel](../running/system/admin-control-panel/index.md). Select a name to see what that person can do. Only super administrators can open the page. Anyone else gets a message saying they must be a super administrator.

An administrator's **Administrator type** is either **Super administrator** or **Regular administrator**. Super administrators have both Cloud permissions automatically. A regular administrator has only the ones selected under **Permissions**. See [Set an administrator's permissions](../running/members/staff/set-administrator-permissions.md).

## What each permission allows

**Cloud: Access file manager** opens **Setup > XenForo Cloud > File manager**. An administrator with it can upload images, create folders, and delete any file or folder there, including other people's. Deleted files can't be recovered from the file manager. Without the permission, the page isn't in the menu.

**Cloud: Manage backups** allows an administrator to:

- [start a backup](./backups/back-up-now.md)
- open a backup to [see its details](./backups/check-your-backups.md)
- [ask for a backup to download](./backups/download-a-backup.md)
- change the [backup time](./backups/set-the-backup-time.md) on the home page of the admin control panel, if they also have **Manage options**.

The email that says a download is ready goes to the xenforo.com customer account that holds the subscription, not to the administrator who asked for it.

## What the permissions don't cover

- **Seeing the list of backups.** Every administrator can see when backups ran, their size and whether they worked. The list is on the home page and at **Setup > XenForo Cloud > Backups**. That page shows a **Backup now** button to everyone, but it gives a permission error without **Cloud: Manage backups**.
- **The Cloud options.** The backup time, `robots.txt` and `ads.txt` are also in **Setup > Options**, where anyone with **Manage options** can change them.
- **The subscription.** Billing, upgrades and the board's domain are managed [on xenforo.com](./subscription/index.md) with a customer account, which is separate from an administrator's account on the board.

## Who to give them to

Give **Cloud: Access file manager** to people who look after the board's appearance. They often need **Manage styles, style properties, and templates** too, which covers the board's [styles](../concepts/styles-and-languages/styles.md) (its designs) and [templates](../concepts/styles-and-languages/templates.md). Give **Cloud: Manage backups** to people who install add-ons or make other large changes, so that they can back up first.

## Related

- [Administrators and admin permissions](../concepts/groups-and-permissions/administrators.md): how admin permissions work on any board
- [Add an administrator](../running/members/staff/add-an-administrator.md)
- [Files and the file manager](./files/index.md)
- [XenForo Cloud backups](./backups/index.md)
