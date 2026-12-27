---
title: How XenForo sends email
description: Which emails XenForo sends, the transports it can use, sender addresses, and what affects deliverability (DKIM and bounces).
type: explanation
covers:
  - concept:XF:email
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

XenForo sends email to members and [administrators](../groups-and-permissions/administrators.md), such as the message that confirms a new account or the notification of a reply. It writes each email itself, then hands it to a mail system to deliver. If that handover isn't set up well, members can't confirm accounts or reset passwords, so an administrator should understand it before opening a board. The settings are in the [admin control panel](../../running/system/admin-control-panel/index.md) under **Setup > Options > Email options**.

## Which emails XenForo sends

- **Account emails**: confirming an email address, resetting a password, [two-step verification](../members/two-step-verification.md) codes, and notices that a password or email address has changed.
- **Notifications**: replies in watched [threads](../content/threads-and-posts.md) and [forums](../forums/index.md), and [direct messages](../../using/direct-messages/index.md). Each member [chooses which of these they receive](../../using/notifications/email-preferences.md).
- **Activity summary**: a digest of recent content for members who haven't visited for a while. See [Set up the activity summary email](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md).
- **Emails you write**: messages from administrators to [members you choose](../../running/communication-and-seo/communication/email-members.md), and a welcome email if you set one up.
- **Emails to staff**: reports and content waiting for approval, sent to [moderators](../../moderating/basics/index.md) who ask for them, plus messages from the contact form and warnings from the [file health check](../../installing/maintenance/check-file-health.md).

## The transport

The transport is the route an email takes out of XenForo. **Email transport method** offers four:

| Transport | How the email leaves the board |
| --- | --- |
| **PHP built-in mail system** | Through the mail program on the board's own server. This is the default. |
| **SMTP** | Through a mail server you name, using the standard protocol for sending email. Most email services give you the details to enter. |
| **Google OAuth** | Through a Google account that you authorize, without storing its password in XenForo. |
| **Microsoft OAuth** | The same, through a Microsoft account. |

See [Set up outgoing email](../../installing/email/set-up-outgoing-email.md) to choose one, and [Test outbound email](../../installing/email/test-outbound-email.md) to check it.

## When emails are sent

XenForo sends urgent emails, such as password resets and two-step verification codes, straight away. Notifications go into the [job queue](./background-jobs.md) instead, so nobody has to wait while they go out. If queued jobs aren't running, those notifications don't arrive.

When the transport refuses an email, XenForo records the reason in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md). It tries a queued email up to five more times over about 21 hours, then drops it. Password resets and other emails that don't go through the queue aren't tried again.

## Sender addresses

- **Default email address**: the address that emails come from.
- **Default email sender name**: the name shown with it. If it's empty, XenForo uses the board's title.
- **Contact email address**: where messages for the board's administrators go, such as those from the contact form.
- **Bounced email address**: where other mail servers return emails they can't deliver. If it's empty, they go to the default email address.

## What affects delivery

An email that leaves the board can still be rejected or filed as spam by the service that receives it. XenForo has two features that help:

- **DKIM** (DomainKeys Identified Mail) adds a signature that lets the receiving service check that the email really came from your domain. XenForo creates the key, and you add a matching record to your domain's DNS. XenForo signs nothing until it has found that record, and then only emails whose sender address is at exactly that domain. See [Set up DKIM email authentication](../../installing/email/set-up-dkim.md).
- **Bounce handling** stops XenForo from repeatedly emailing addresses that don't work. See [Email bounce and unsubscribe handling](./email-bounces.md).

:::note[XenForo Cloud]
On XenForo Cloud, while your board uses the default email transport method, some email options, including those for DKIM and the bounce and unsubscribe mailboxes, are managed for you and aren't shown. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Related

- [Email options](../../reference/options/email.md): every email setting
- [Email settings in config.php](../../installing/config/email.md): turn off all email, for example on a test board
- [Email isn't sending](../../troubleshooting/email/email-not-sending.md)
- [Email goes to spam](../../troubleshooting/email/email-goes-to-spam.md)
