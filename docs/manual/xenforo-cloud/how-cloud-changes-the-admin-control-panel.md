---
title: The control panel on XenForo Cloud
description: What XenForo Cloud manages for you, which settings are hidden and which extra pages appear under XenForo Cloud.
type: explanation
covers:
  - concept:XF:xenforo-cloud-differences
  - acp-navigation:XF:setup
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

On XenForo Cloud, XenForo's hosted service, your [board](../concepts/board/index.md) has the same [admin control panel](../running/system/admin-control-panel/index.md) as any other XenForo board, with a few changes. It has extra pages for backups and files, and some settings are missing because XenForo manages them. This page is for administrators who can't find a setting that the rest of this manual describes, or who want to know what the extra pages do.

## The Setup menu and its XenForo Cloud section

**Setup** is the menu for settings that affect the whole board. On every board it holds the [options](../concepts/board/options.md), the board's navigation, advertising, and connections to other services such as payment providers.

On XenForo Cloud, the menu also has a **XenForo Cloud** section, with two pages:

- **Backups** lists your board's backups. From here you can [start a backup](./backups/back-up-now.md) or [download one](./backups/download-a-backup.md).
- **File manager** is where you [upload images](./files/upload-files.md) to use on the board.

Each page has its own [admin permission](./cloud-administrator-permissions.md). Without **Cloud: Access file manager**, an administrator doesn't see **File manager**. Without **Cloud: Manage backups**, they can see the list of backups but can't open, start or download one.

## Settings that are managed for you

| Setting | On XenForo Cloud |
| --- | --- |
| **Board URL**, in **Setup > Options > Basic options** | A message replaces it. The board's address is set in the customer area on xenforo.com, where you can [connect your own domain](./subscription/connect-your-own-domain.md). |
| **Enable board URL canonicalization**, in the same group | Not shown. |
| Settings for bounced email, unsubscribe requests and DKIM (a signature that shows an email is really from you), in **Setup > Options > Email options** | A message replaces them while **Email transport method** is **PHP built-in mail system**, the default. See [Email on XenForo Cloud](./email-on-xenforo-cloud.md). |

Some features that need work on the server are ready when your board is created. For example, [XenForo Enhanced Search](../official-add-ons/enhanced-search/index.md) is already set up, so you don't need a search server of your own.

You also can't edit `config.php`, the settings file on a board's server, so skip any instructions that use it. See [XenForo Cloud without server file access](./no-server-file-access.md).

## Extra options

**Setup > Options > Basic options** has three options that other boards don't have:

- **Backup time of day (hour)** [sets when the two daily backups run](./backups/set-the-backup-time.md).
- **Customize ads.txt** [controls the file](./files/customize-ads-txt.md) that tells advertisers who may sell ads on your board.
- **Customize robots.txt** [controls the file](./files/customize-robots-txt.md) that tells search engines which pages to leave alone. You see it only if you [show advanced options](../running/system/admin-control-panel/show-advanced-options.md).

## Other differences

- **The home page** of the admin control panel has a **Recent backups** list, and a **Backup options** box for administrators who can change the backup time.
- **The PHP version link** in the **Server environment report** on the home page [shows a permission error](./php-information-permission-error.md) instead of details about the server.
- **Add-ons:** XenForo, Media Gallery, Resource Manager and Enhanced Search are [updated for you](./software-xenforo-cloud-updates.md), and other add-ons are [checked before you can install them](./add-on-approval.md).

## Related

- [XenForo Cloud](./index.md): all the pages about running a Cloud board
- [Change an option](../running/system/admin-control-panel/change-an-option.md)
- [Your XenForo Cloud subscription](./subscription/index.md): the settings that are on xenforo.com instead
