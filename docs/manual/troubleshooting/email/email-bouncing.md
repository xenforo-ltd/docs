---
title: Email to a member is bouncing
description: Restore a member whose account was limited after email to their address bounced, and find out why it happened.
type: troubleshooting
covers:
  - troubleshooting:XF:email-bouncing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A bounce is the message a mail server sends back when it can't deliver an email. If your board [handles bounces](../../concepts/system/email-bounces.md), XenForo stops sending notifications to a member whose email keeps bouncing. The member sees "Attempts to send emails to `<their address>` have failed. Please update your email." in a notice on the board. Until it's fixed, they have only the [permissions](../../concepts/groups-and-permissions/permissions.md) of a guest (a visitor who isn't logged in), so they usually can't post.

The member can fix this themselves. An [administrator](../../concepts/groups-and-permissions/administrators.md) can find out why it happened, or fix it for them.

## Before you start

As an administrator, you need the **View logs** permission to see why email bounced, **Manage users and moderators** to change a member's account, and **Manage options** to change the bounce threshold.

## Ask the member to update their address

1. Ask the member to log in and select **Update your contact details** in the notice.
2. Ask them to enter a working address, or the same one if it works again. [Fix a bouncing email address](../../using/account/fix-a-bouncing-email.md) has the steps.

The notice disappears. If your board asks new members to confirm their email address, the member must also follow the link in the email they get.

## Find out why it bounced

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Logs > Errors > Email bounce log**.

2. Find the member's address under **Recipient**, and look at **Action**:

   | Action | What it means |
   | --- | --- |
   | **Hard bounce** | A permanent failure, such as an address that doesn't exist |
   | **Soft bounce logged** | A failure that may be temporary, such as a full mailbox. The account hasn't changed. |
   | **Too many soft bounces** | Temporary failures kept happening, so XenForo treated the address as not working |
   | **Skipped (untrusted)** | XenForo couldn't verify the bounce, so it did nothing |
   | **None** | XenForo did nothing, for example because no member has that address |

3. Select **View** to read the message, which usually includes the mail server's reason.

If the reason is that your board's email was blocked or looks like spam, the member's address isn't the problem. See [Email goes to spam](./email-goes-to-spam.md).

XenForo keeps log entries for 30 days. It doesn't change the account of a moderator, an administrator or a member displayed as staff, so this log is where you find out that their email bounces.

## Fix the account yourself

Do this if the member can't, or if the address was working all along.

1. Go to **Users > Search for users** and [open the member's account](../../running/members/users/find-a-member.md).
2. Correct **Email** if it's wrong. XenForo doesn't ask the member to confirm an address you enter, so make sure it's theirs.
3. Set **User state** to **Valid**. Changing the address alone doesn't do this.
4. Select **Save**.

The notice disappears for the member, and they can post again. If email to the address still fails, XenForo marks the account again.

## Fix many members at once

If many accounts are marked at about the same time, the cause is probably your board's email or one mail provider, not the members.

1. Read a few entries in the email bounce log and fix the reason they share. If you set the accounts to **Valid** first, they bounce again.
2. [Batch update the members](../../running/members/users/batch-update-members.md): under **User state**, leave only **Email invalid (bounced)** selected, then set **Set user state** to **Valid**.

If XenForo gives up on temporary failures too soon, raise the numbers in **Soft bounce trigger threshold**, under **Setup > Options > Email options**. It's an [advanced option](../../running/system/admin-control-panel/show-advanced-options.md). To undo the change, enter the old numbers again.

## If none of these fixed it

Ask the member to contact their email provider with the reason from the bounce message, or to use an address with another provider. If the log has no entry for the address, see [Get help with XenForo](../../get-started/get-help.md). On XenForo Cloud, where bounces are managed for you while you use the default **Email transport method**, [contact support](../../account/customer-area/contact-support.md).

## Related

- [View the email bounce log](../../running/system/logs-and-maintenance/view-the-email-bounce-log.md)
- [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md): turn bounce handling on or off
- [User states](../../concepts/members/user-states.md)
