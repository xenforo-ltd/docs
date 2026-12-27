---
title: Email on XenForo Cloud
description: Which email settings XenForo Cloud manages for you, which ones you still control, and what changes if you send email another way.
type: explanation
covers:
  - concept:XF:cloud-email
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [board](../concepts/board/index.md) sends email to confirm accounts, reset passwords and tell members about replies. On XenForo Cloud, XenForo's hosted service, some of the settings behind that email are managed for you, so the [admin control panel](../running/system/admin-control-panel/index.md) shows fewer email options than the rest of this manual describes. This page is for [administrators](../concepts/groups-and-permissions/administrators.md) with the **Manage options** permission, who can see those options.

## What XenForo Cloud manages

**Email transport method** is the option that decides how email leaves your board. You'll find it in the admin control panel, under **Setup > Options > Email options**. Its default is **PHP built-in mail system**.

While you use the default method, that page hides the options for these subjects:

- **Bounces**, the messages that come back when an email can't be delivered: **Bounced email address** and **Automated bounced email handler**.
- **Unsubscribe requests** that members send from their email app: **Unsubscribe email handling**, **Unsubscribe email address** and **Automated unsubscribe email handler**.
- **Return addresses that identify the member**, used for both of these: **Enable variable email address values for automated email handling**.
- **DKIM** (DomainKeys Identified Mail), a signature that helps receiving mail servers check where an email came from: **DKIM email authentication**.
- **Contact form email**: **Sender info in from header on contact emails**.

In their place is a message that begins "Some typical email options are managed by XenForo Cloud and are not displayed here." You don't need to set any of them up, and [showing advanced options](../running/system/admin-control-panel/show-advanced-options.md) doesn't bring them back.

## What you still control

The other email options are still there for you to set, such as **Default email address**, **Default email sender name** and **Contact email address**, where messages from the board's contact form go. [Email options](../reference/options/email.md) describes them. You can also [send a test email](../installing/email/test-outbound-email.md) at any time, if you have the **Perform checks and tests** admin permission.

## If you send email another way

You can change **Email transport method** to send through your own email service, or through a Google or Microsoft account. [Set up outgoing email](../installing/email/set-up-outgoing-email.md) explains each method.

The hidden options then appear, and they're yours to set up, as on a self-hosted board. That includes [DKIM](../installing/email/set-up-dkim.md), which you can't set up in XenForo while you use the default method, and [bounced and unsubscribe emails](../installing/email/handle-bounced-email.md). Some of them are advanced options, so you may need to show those first.

If you change back to **PHP built-in mail system**, XenForo Cloud manages these settings again and the options disappear. Changing the method also erases the SMTP, Google or Microsoft details you entered, so keep a copy if you might go back to them. What you entered in the hidden options is kept, and shows again if you stop using the default method.

## Questions about the managed settings

XenForo support can tell you more about the settings you can't see. The message on the options page links to the support ticket form, and [Contact support](../account/customer-area/contact-support.md) explains how to use it. If members aren't getting email, start with [Email isn't sending](../troubleshooting/email/email-not-sending.md).

## Related

- [How XenForo sends email](../concepts/system/email.md): which emails a board sends, and when
- [Email bounce and unsubscribe handling](../concepts/system/email-bounces.md)
- [The control panel on XenForo Cloud](./how-cloud-changes-the-admin-control-panel.md): other differences from a self-hosted board
