---
title: A backup can't be downloaded
description: What to do when a XenForo Cloud backup has no Download button, the request fails, or the download email doesn't arrive.
type: troubleshooting
covers:
  - troubleshooting:XF:cloud-backup-download-unavailable
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

You want to [download a backup](./download-a-backup.md) of your [board](../../concepts/board/index.md) on XenForo Cloud, but its row in the list has no **Download** button, you see an error, or you never get the email with the link. An administrator can work through these causes in the [admin control panel](../../running/system/admin-control-panel/index.md), at **Setup > XenForo Cloud > Backups**.

## Check your permission

If no row in the list has a **View** or **Download** button, your administrator account doesn't have the **Cloud: Manage backups** permission.

1. Ask a [super administrator](../../concepts/groups-and-permissions/administrators.md) to give you **Cloud: Manage backups**. See [Set an administrator's permissions](../../running/members/staff/set-administrator-permissions.md).
2. Reload the list. Completed backups that are still available have a **Download** button.

## Check that the backup is complete and still available

If only some rows have no **Download** button, those backups can't be downloaded. If you open the download from a page you loaded earlier, you may see "The backup is not complete and cannot be downloaded or is no longer available."

Look at the **Status** column:

- **Starting**, **Database dump** or **Backup**: the backup is still running. Reload the list later. The button appears once the backup is complete and available.
- **Failed**: there's nothing to download. Choose another backup, or [start a new one](./back-up-now.md).
- **Complete**: the backup is no longer available. The list still shows backups that can no longer be downloaded. Choose one that has a **Download** button. See [how long backups are kept](./index.md#the-daily-backups).

If you need something from a backup that's no longer available, [contact support](../../account/customer-area/contact-support.md).

## Try again after an error

If you see one of these messages after you select **Download** and then **Confirm**, your request may not have gone through:

- "An error occurred while trying to trigger the download process. Please try again later."
- "An exception occurred while trying to trigger the backup process. Please try again later."

Wait a while, then request the download again. When the request is accepted, the page reloads without an error.

## Find the download email

The email doesn't go to the administrator who asked for the download. It goes to the owner of the XenForo Cloud account, at the email address of the [customer account](../../account/customer-area/index.md) on xenforo.com that holds the subscription.

1. Ask the account owner to look for the subject "XenForo - Cloud backup download ready", in their spam folder too.
2. Ask them to check that the email address on the customer account is right. See [View and update your account details](../../account/customer-area/update-account-details.md).
3. Wait for up to 24 hours after the request. A download can take a long time to prepare, and requesting it again doesn't make it faster.
4. If there's still no email after 24 hours, [contact support](../../account/customer-area/contact-support.md).

## Request a new link if the old one has expired

The link in the email works only until the date given there. After that, [request the download again](./download-a-backup.md). If the same backup is no longer available, choose one that is.

## If none of these fixed it

[Contact support](../../account/customer-area/contact-support.md) with your board's address, the backup's start date, the date and time you requested the download, and the exact text of any error.

## Related

- [Check your backups](./check-your-backups.md): what each status means
- [XenForo Cloud administrator permissions](../cloud-administrator-permissions.md)
