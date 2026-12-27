---
title: Move from Cloud to your own server
description: Move a XenForo Cloud board, with its content and members, to a server you run yourself.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can leave XenForo Cloud, XenForo's hosted service, and run the same [board](../../concepts/board/index.md) on your own server. You download a backup of your content, buy a self-hosted license, and set the board up on your server. This is for the person who holds the XenForo Cloud subscription, together with an administrator of the board.

There's no automatic way to do this, so start by asking XenForo support what your board needs.

## Before you start

- Read [XenForo Cloud and self-hosted XenForo](../../get-started/cloud-or-self-hosted.md). On your own server, upgrades, backups, email and security become your job.
- [Buy a self-hosted license](../../account/licenses/buy-a-license.md). You download XenForo for your own server through a license.
- Prepare a server that meets the [server requirements](../install/server-requirements.md), with a new, empty database.
- To download a backup, you need the **Cloud: Manage backups** [administrator permission](../../xenforo-cloud/cloud-administrator-permissions.md). The download link is emailed to the owner of the XenForo Cloud account.

## Steps

1. [Contact support](../../account/customer-area/contact-support.md). Say that you're moving your board to your own server, and ask:
   - what the backup contains, and whether it includes every uploaded file
   - which version of XenForo to install to match it
   - what to change or remove before the board runs outside XenForo Cloud
   - which of your [add-ons](../../concepts/board/add-ons.md) you need to download or buy separately
   - what happens to links to your old address, if you use an address that XenForo provided

2. Practice first. [Download a backup](../../xenforo-cloud/backups/download-a-backup.md) and set it up on your server with support's instructions. [Restore your board from a backup](./restore.md) shows how to import a database, edit `src/config.php` and check file permissions. Before you first open the practice copy, follow [Create a test copy of your board](./create-a-test-copy.md) to stop it from emailing your members.

3. On the day of the move, [close the Cloud board](../../running/system/logs-and-maintenance/close-the-board.md), so that nothing is posted after the last backup.

4. [Back up now](../../xenforo-cloud/backups/back-up-now.md), then download that backup and set it up on your server in place of the practice copy. Leave out any lines you added to `src/config.php` to make the practice copy private, or the real board won't send email.

5. On your server, set up what XenForo Cloud did for you: [outgoing email](../email/set-up-outgoing-email.md), [friendly URLs](../server/set-up-friendly-urls.md) and [regular backups](./back-up.md).

6. If you use your own domain, change its DNS records to your server. If the board's address changes, follow [Change your board's domain or folder](./change-url.md).

7. [Open the board](../../running/system/logs-and-maintenance/close-the-board.md) on your server, and check it as described below.

   :::danger
   When a Cloud subscription ends, all the data stored for it is deleted. Cancel only after you've checked the board on your own server and saved a copy of the last backup.
   :::

8. [Cancel your Cloud subscription](../../xenforo-cloud/subscription/cancel-or-reactivate.md). The board on XenForo Cloud keeps running until the end of the period you've paid for.

## Check that it worked

- The newest [threads and posts](../../concepts/content/threads-and-posts.md) from the Cloud board are there, with their attachments and avatars.
- You and another member can log in with your existing passwords.
- A [test email](../email/test-outbound-email.md) arrives.
- Your add-ons and [styles](../../concepts/styles-and-languages/styles.md) work.

## Undo the change

Until the subscription ends, the Cloud board is still there. Point your domain back to it and open it again. Anything posted on your own server since the move won't be on it. If you've already canceled, you can reactivate the subscription until the date it ends.

After that date, going back means a new subscription and [moving the board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md) again.

## Related

- [XenForo Cloud backups](../../xenforo-cloud/backups/index.md)
- [A backup can't be downloaded](../../xenforo-cloud/backups/backup-download-unavailable.md)
- [Installing and hosting XenForo](../index.md)
