---
title: Email bounce and unsubscribe handling
description: How XenForo reads bounce and unsubscribe mailboxes, the difference between hard and soft bounces, and what happens to a user whose email bounces.
type: explanation
covers:
  - concept:XF:email-bounce-handling
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A bounce is the message a mail server sends back when it can't deliver an email. XenForo can read these messages and stop emailing members whose addresses don't work. It can also act on requests to unsubscribe that members send from their email app. Administrators set this up, and it can help keep the board's email from being treated as spam.

The settings are under **Setup > Options > Email options**. Several are advanced options, so you may need to [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md) first.

:::note[XenForo Cloud]
On XenForo Cloud, while your board uses the default email transport method, the mailbox options and **Unsubscribe email handling** are managed for you and aren't shown. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## How XenForo reads the mailbox

Bounces go to the **Bounced email address**, or to the **Default email address** if that's empty. XenForo does nothing with them until you set a **Bounced email address**, turn on **Automated bounced email handler** and give it access to that mailbox, using POP3 or IMAP (the standard protocols for reading a mailbox), or by authorizing a Google or Microsoft account. A [cron entry](./cron-entries.md) then checks the mailbox every 30 minutes.

:::warning
XenForo deletes every email it reads from the mailbox, whether or not it's a bounce. Use a mailbox that receives nothing else.
:::

## Hard and soft bounces

XenForo works out from each message why the email failed:

- **A hard bounce** is a permanent failure, such as an address that doesn't exist or a mailbox that's been disabled. XenForo acts on the first one.
- **A soft bounce** may be temporary, such as a full mailbox or a mail server that isn't answering. XenForo also counts a failure as soft when it can't tell the reason. It acts only when there have been too many.

**Soft bounce trigger threshold** sets how many is too many. By default, a member must have at least 3 bounces, on at least 3 different days, with at least 5 days between the oldest and the newest. All three must be true, and only the last 30 days count.

Other replies that arrive in the mailbox, such as out-of-office messages and notices of a delay, don't count against the member.

## What happens to the member

XenForo changes the member's [user state](../members/user-states.md) to **Email invalid (bounced)**. Until that's put right:

- XenForo sends them no notification or activity summary emails.
- They have only the [permissions](../groups-and-permissions/permissions.md) of a guest (a visitor who isn't logged in), so they usually can't post.
- A notice on the board says "Attempts to send emails to `<their address>` have failed. Please update your email.", with a link to change it.

The member's account goes back to normal when they [enter a working address](../../using/account/fix-a-bouncing-email.md), or the same one if it works again. If the board asks new members to confirm their email address, they must confirm this one too. An administrator can also set **User state** back to **Valid** when [editing the member](../../running/members/users/edit-a-member.md).

XenForo never does this to [moderators](../../moderating/basics/index.md), [administrators](../groups-and-permissions/administrators.md) or members displayed as staff. Their bounces appear only in the [email bounce log](../../running/system/logs-and-maintenance/view-the-email-bounce-log.md), which keeps every message XenForo processed for 30 days.

## Unsubscribe requests

Optional emails, such as notifications, carry a hidden header that lets an email app show its own unsubscribe button. **Unsubscribe email handling** sets how the app passes the request on. You can use either method, or both:

- **Send unsubscribe requests via HTTP** is on by default and needs no mailbox. The app contacts the board directly. XenForo turns off the member's emails about watched content, activity summaries, emails from administrators and [moderator notifications](../../moderating/basics/moderator-email-notifications.md). If the request came from an email about a [direct message](../../using/direct-messages/index.md), it turns those off too. The member gets an email to confirm the change, unless you turn off **Send email unsubscribe confirmation**.
- **Send unsubscribe requests via email** makes the app send an email to the **Unsubscribe email address**. XenForo reads that mailbox, and deletes what it reads, only if you turn on **Automated unsubscribe email handler**. Otherwise, someone has to act on each request by hand. The automatic handler turns off activity summaries, emails from administrators and moderator notifications, but not emails about watched content or direct messages.

## Matching a message to a member

A returned message doesn't always say clearly which member it's about, and it could be forged. **Enable variable email address values for automated email handling** solves both problems. It adds the member's address and a verification code to the return address, such as `bounce+123abc+user=domain.com@example.com`. The mailbox must accept email sent to those longer addresses: ask your email provider whether it supports "plus" addresses or a catch-all mailbox.

- **For bounces**, turning it on is strongly recommended. XenForo then ignores any bounce it can't verify, and the log shows it as **Skipped (untrusted)**. With it off, XenForo trusts the address it finds in the message.
- **For automatic unsubscribe requests by email**, it's essential. With it off, XenForo doesn't recognize the requests: it deletes them and leaves the member's settings as they were.

## Related

- [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md): set up both handlers
- [Email to a member is bouncing](../../troubleshooting/email/email-bouncing.md)
- [How XenForo sends email](./email.md)
- [Email options](../../reference/options/email.md)
