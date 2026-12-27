---
title: View the email bounce log
description: See which emails were returned, why, and what XenForo did about each one.
type: how-to
covers:
  - acp-task:XF:view-the-email-bounce-log
  - acp-navigation:XF:emailBounceLog
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A bounce is the message a mail server sends back when it can't deliver an email. The email bounce log lists the messages XenForo has read from your bounce mailbox and what it did about each. Look here when a member says they've stopped getting emails, or that the board tells them to update their address. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

The log stays empty until you [set up bounce handling](../../../installing/email/handle-bounced-email.md).

:::note[XenForo Cloud]
On XenForo Cloud, bounce handling is managed for you while your board uses the default **Email transport method**. See [Email on XenForo Cloud](../../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Steps

1. In the admin control panel, go to **Logs > Errors > Email bounce log**. The newest entries come first, and XenForo keeps them for 30 days.
2. Find the address under **Recipient**. If it belongs to a member, selecting it opens their account.
3. Check **Type** against [Bounce types](#bounce-types), and **Action** against [Bounce actions](#bounce-actions).
4. To find out why the email was returned, select **View**. The original message opens as plain text. If it has a line that starts `Diagnostic-Code:`, that's the reason the mail server gave.

## Bounce types

**Type** says what kind of message came back.

| Type | What it means |
| --- | --- |
| **Bounce** | The email wasn't delivered. Point to the word to see the mail server's status code, if it gave one. |
| **Delay** | The mail server hasn't delivered the email yet and is still trying. |
| **Challenge** | An anti-spam service asked the sender to confirm that they're a person. |
| **Auto-reply** | An automatic answer, such as an out-of-office message |
| **Unknown** | XenForo couldn't tell what the message was. |

## Bounce actions

**Action** says what XenForo did about the message.

| Action | What it means |
| --- | --- |
| **Hard bounce** | The failure is permanent, so XenForo stops sending the member notifications. |
| **Soft bounce logged** | The failure may be temporary. XenForo counted it and did nothing else. |
| **Too many soft bounces** | The member's temporary failures reached the **Soft bounce trigger threshold**, so XenForo stops sending them notifications. |
| **Skipped (untrusted)** | XenForo couldn't verify that the bounce was genuine, so it ignored it. |
| **None** | Nothing was done: the message wasn't a bounce, or it couldn't be matched to a member or a cause. |

To stop emailing a member, XenForo changes their [user state](../../../concepts/members/user-states.md) to **Email invalid (bounced)**. It never does this to [moderators](../../../moderating/concepts/moderators.md), administrators or members displayed as staff, even when the log says **Hard bounce** or **Too many soft bounces**. [Email bounce and unsubscribe handling](../../../concepts/system/email-bounces.md) explains the limit and what the member sees.

To get a member's email working again, see [Email to a member is bouncing](../../../troubleshooting/email/email-bouncing.md).

## Related

- [Fix a bouncing email address](../../../using/account/fix-a-bouncing-email.md): what the member does
- [Email isn't sending](../../../troubleshooting/email/email-not-sending.md): when no one gets email
- [Search the logs](./search-the-logs.md): find a bounce by address
