---
title: Handle bounced and unsubscribe emails
description: Let XenForo read bounce and unsubscribe mailboxes, so it stops emailing addresses that don't work and members who opt out.
type: how-to
covers:
  - acp-task:XF:setup-bounce-handling
  - acp-navigation:XF:emailBounceLog
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

When an email can't be delivered, the receiving mail server usually sends back a message to say so: a bounce. XenForo can read these from a mailbox and stop emailing addresses that don't work, which helps keep your board's email out of spam folders. It can also read requests to unsubscribe. You need to be an administrator with the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Set up outgoing email](./set-up-outgoing-email.md) first.
- Create a mailbox that's used only for your board's bounces. If you also want to process unsubscribe emails, create a second one. XenForo deletes every message it reads.
- Have each mailbox's POP3 or IMAP connection details: host name, port, username, password and encryption. POP3 and IMAP are the standard protocols for reading a mailbox. For a Google or Microsoft mailbox, you can use OAuth instead.

When email to a member fails permanently, or fails temporarily too often, XenForo stops sending them notification emails and asks them to update their address. Until they do, they have only the permissions of a guest (a visitor who isn't logged in). This doesn't happen to moderators, administrators or members marked as staff. See [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md).

:::note[XenForo Cloud]
On XenForo Cloud, these options are managed for you and aren't shown while your board uses the default **Email transport method**. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Steps

Both tasks use **Setup > Options > Email options** in the admin control panel. Some of these options are hidden until you [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

### Process bounced emails

1. In **Bounced email address**, enter the address of your bounce mailbox.

2. If the mailbox accepts `+` addresses, as Gmail does, or is a catch-all that receives email for any address at the domain, select **Enable variable email address values for automated email handling**. XenForo then adds the recipient's address to the address that bounces return to, so it can tell reliably whose email bounced. If the mailbox does neither, leave this clear, or bounces won't reach it.

3. Select **Save**.

   :::danger
   Once you finish the next two steps, XenForo deletes every message it finds in the mailbox, whether or not it's a bounce. This can't be undone. Never use a mailbox that receives other email.
   :::

4. Under **Automated bounced email handler**, select **Enable**.

5. Choose how to connect, then select **Continue**:
   - For **POP3** or **IMAP**, enter the **Host**, port, username and password, choose the **Encryption**, then select **Save**.
   - For **Google OAuth** or **Microsoft OAuth**, enter the **Client ID** and **Client secret**, which you get in the same way as for [outgoing email](./set-up-outgoing-email.md#send-through-a-google-or-microsoft-account). The redirect URL is the same one too. Choose **POP3** or **IMAP** as the **Connection type**, select **Continue**, then log in to the bounce mailbox's account.

### Process unsubscribe emails

You can skip this unless you want to accept requests by email. By default, email apps that offer an unsubscribe button send the request to your board directly, with no mailbox.

To have XenForo process these requests, **Enable variable email address values for automated email handling** (step 2 of [Process bounced emails](#process-bounced-emails)) must be selected, and this mailbox must accept `+` addresses or be a catch-all. Without that setting, XenForo doesn't recognize the requests: it deletes them and leaves the member's settings as they were.

1. Under **Unsubscribe email handling**, leave **Send unsubscribe requests via HTTP** selected, and also select **Send unsubscribe requests via email**.

2. In **Unsubscribe email address**, enter the address of your unsubscribe mailbox.

3. Select **Save**.

   :::danger
   After the next step, XenForo deletes every message it finds in this mailbox too. This can't be undone.
   :::

4. Under **Automated unsubscribe email handler**, select **Enable**, then connect the mailbox as you did for bounces.

If you don't enable the handler, you have to read this mailbox and act on the requests yourself.

A request that the handler processes turns off news and update emails, activity summary emails and, for a moderator, moderator notification emails. It doesn't turn off emails about direct messages or watched [threads](../../concepts/content/threads-and-posts.md) and forums.

## Check that it worked

XenForo reads each mailbox twice an hour. To test bounces:

1. [Send a test email](./test-outbound-email.md) to an address that doesn't exist, at a domain you control. This needs the **Perform checks and tests** admin permission.
2. Wait for the bounce to reach your mailbox, then for up to half an hour more.
3. Go to **Logs > Errors > Email bounce log**, which needs the **View logs** admin permission. The bounce is listed with its **Recipient**, **Date**, **Type** and **Action**. The action is **None**, because the address doesn't belong to a member.

If nothing is listed, look in **Logs > Errors > Server error log** for an entry that starts "Bounce connection error". For the unsubscribe mailbox, it starts "Unsubscribe connection error".

## Undo the change

Under **Automated bounced email handler** or **Automated unsubscribe email handler**, select **Change**, choose **Disabled**, then select **Continue**. XenForo stops reading the mailbox. Members already marked as bounced stay marked until [their address is fixed](../../troubleshooting/email/email-bouncing.md).

## Related

- [View the email bounce log](../../running/system/logs-and-maintenance/view-the-email-bounce-log.md): what each entry means
- [Fix a bouncing email address](../../using/account/fix-a-bouncing-email.md): what members do
- [Email options](../../reference/options/email.md): including **Soft bounce trigger threshold**, how many temporary failures are too many
