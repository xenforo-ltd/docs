---
title: Email options
description: The options under Setup > Options > Email options, with what each one controls.
type: reference
covers:
  - option:XF:activitySummaryEmail
  - option:XF:activitySummaryEmailBatchLimit
  - option:XF:bounceEmailAddress
  - option:XF:contactEmailSenderHeader
  - option:XF:emailBounceHandler
  - option:XF:emailDkim
  - option:XF:emailSenderName
  - option:XF:emailSoftBounceThreshold
  - option:XF:emailTransport
  - option:XF:emailUnsubscribeHandler
  - option:XF:enableVerp
  - option:XF:sendUnsubscribeConfirmation
  - option:XF:unsubscribeEmailAddress
  - option:XF:unsubscribeEmailHandling
  - option:XF:watchAlertActiveOnly
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

These [options](../../concepts/board/options.md) are in the **Email options** group. Administrators change them in the admin control panel at **Setup > Options > Email options**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Sender info in from header on contact emails {#contactEmailSenderHeader}

If enabled, emails sent via the "Contact us" form will be sent with the sender's info in the "From" header rather than the "Reply-To" header. Enabling this may help with situations where replying to a contact message does not go to the correct address, but it may not be compatible with all SMTP servers.

- **Option ID:** `contactEmailSenderHeader`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

## Default email sender name {#emailSenderName}

If specified, emails sent by XenForo will default to being from this name. If no value is entered, the board name will be used.

- **Option ID:** `emailSenderName`
- **Type:** Text
- **Default:** Empty
- **Read more:** [Set up outgoing email](../../installing/email/set-up-outgoing-email.md)

## Email transport method {#emailTransport}

- **Option ID:** `emailTransport`
- **Type:** One of: PHP built-in mail system; SMTP; Google OAuth; Microsoft OAuth. Select Change to choose
- **Default:** PHP built-in mail system
- **Read more:** [Test outbound email](../../installing/email/test-outbound-email.md), [Email settings in config.php](../../installing/config/email.md), [Email isn't sending](../../troubleshooting/email/email-not-sending.md)

## DKIM email authentication {#emailDkim}

DomainKeys Identified Mail (DKIM) is a method of email authentication to detect forged sender addresses which are often used in phishing and email spam. DKIM allows the receiver to verify that an email claimed to have originated from a particular domain was authorised by the owner of that domain.

**Note:** You can only enable this option if you have the [`openssl`](https://secure.php.net/manual/en/book.openssl.php) extension installed and enabled.

- **Option ID:** `emailDkim`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Set up DKIM email authentication](../../installing/email/set-up-dkim.md), [Email goes to spam](../../troubleshooting/email/email-goes-to-spam.md), [Server requirements](../../installing/install/server-requirements.md)

## Bounced email address {#bounceEmailAddress}

If an email cannot be delivered, the bounce notification will be returned to this email address. If left blank, bounced messages will be returned to the default email address. A value is required here if automated bounce handling is to be enabled. Note that this option may not work unless the return path parameter is enabled or mail is sent via SMTP using the Email Transport option.

- **Option ID:** `bounceEmailAddress`
- **Type:** Email address
- **Default:** Empty
- **Read more:** [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md), [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Unsubscribe email handling {#unsubscribeEmailHandling}

Controls whether a `List-Unsubscribe` header is included in outgoing email which enables supporting clients to display a prominent option to allow a user to unsubscribe from emails. By default we recommend the HTTP option. If you select the email checkbox here, an email address must be provided in the "Unsubscribe email address" option below which will receive unsubscribe requests to be processed.

**Note:** If you choose the email option, it will be your responsibility to monitor the mailbox and manually process unsubscribe requests unless you enable the "Automated unsubscribe email handler" option below.

- **Option ID:** `unsubscribeEmailHandling`
- **Type:** Any of: Send unsubscribe requests via HTTP; Send unsubscribe requests via email
- **Default:** Send unsubscribe requests via HTTP
- **Read more:** [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Unsubscribe email address {#unsubscribeEmailAddress}

If you choose to receive unsubscribe requests via email, the email address defined here will receive those email requests.

**Note:** Unless you enable "Automated unsubscribe email handler" below, it will be entirely your responsibility to manually check and process such emails, unless you are using a third party service that will do it for you. A value is required here if you enable the automated option.

- **Option ID:** `unsubscribeEmailAddress`
- **Type:** Email address
- **Default:** Empty
- **Read more:** [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Send email unsubscribe confirmation {#sendUnsubscribeConfirmation}

If selected, a user unsubscribing from emails using the "one-click" functionality provided by their email client will receive an email once the request has been processed.

**Note:** This email will only be sent if the unsubscribe request is processed automatically via the HTTP endpoint or the automated unsubscribe handling.

- **Option ID:** `sendUnsubscribeConfirmation`
- **Type:** On or off
- **Default:** On
- **Read more:** [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Enable variable email address values for automated email handling {#enableVerp}

If enabled, sent emails will include the recipient email address in the bounce/unsubscribe address field. This enables more accurate and more secure automated email handling. If using automated bounce/unsubscribe processing, enabling this option is strongly recommended.

This option requires that the specified account is a catch-all account or supports a "+" as a wildcard separator (such as in Gmail). For example, if this option is enabled with a bounce address of `bounce@example.com`, the email might be returned to `bounce+123abc+user=domain.com@example.com`.

- **Option ID:** `enableVerp`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md), [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Automated bounced email handler {#emailBounceHandler}

This option allows the "Bounced email address" account to be automatically read and processed for bounced email reports. This will detect if emails sent to a user bounce, forcing the user to update their email address and preventing the system from emailing them until this happens. This can help reduce the chance of email sent from your board from being considered spam.

This option will read and remove emails from the specified account when processing. It MUST be directed to an account whose sole purpose is collecting bounce emails from this XenForo installation. A value must be entered for the "Bounced email address" option.

- **Option ID:** `emailBounceHandler`
- **Type:** On or off, with more settings
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Fix a bouncing email address](../../using/account/fix-a-bouncing-email.md), [View the email bounce log](../../running/system/logs-and-maintenance/view-the-email-bounce-log.md), [Email to a member is bouncing](../../troubleshooting/email/email-bouncing.md)

## Automated unsubscribe email handler {#emailUnsubscribeHandler}

If set to "Email" this allows the "Unsubscribe email handling" email account to be automatically read and processed for unsubscribe email requests. Requests to this address will disable all optional outgoing emails for that user.

This option will read and remove emails from the specified account when processing. It MUST be directed to an account whose sole purpose is collecting unsubscribe request emails from this XenForo installation. A value must be entered for the email address in the "Unsubscribe email handling" option.

- **Option ID:** `emailUnsubscribeHandler`
- **Type:** On or off, with more settings
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Stop emails from the links inside them](../../using/notifications/stop-emails.md), [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md), [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Soft bounce trigger threshold {#emailSoftBounceThreshold}

If automated bounce processing is enabled, this criteria will be used to determine when multiple soft bounce failures will be considered permanent and emails will no longer be sent to the user.

All threshold values are limited to bounces generated in the last 30 days.

- **Option ID:** `emailSoftBounceThreshold`
- **Type:** Several settings
- **Default:** Minimum number of bounces: 3; Minimum number of days with bounces: 3; Min. days between oldest and newest bounce: 5
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Email to a member is bouncing](../../troubleshooting/email/email-bouncing.md), [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md), [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)

## Only send watched content alerts/emails to users active in last: {#watchAlertActiveOnly}

If enabled, watched content alerts and emails will only be sent to users that have visited within the specified number of days. This can improve performance on large or very active installations.

- **Option ID:** `watchAlertActiveOnly`
- **Type:** On or off, with a whole number, 1 or more, in days
- **Default:** On; 180 days
- **Read more:** [Watch a thread](../../using/notifications/watch-a-thread.md)

## Enable activity summary email {#activitySummaryEmail}

If enabled, users who have not visited for a while will receive an email to keep them updated about recent content. The content of the email can be configured at **Communication > Activity summary**.

Note: Users can decide to opt-in/opt-out of receiving the activity summary email in their account preferences.

- **Option ID:** `activitySummaryEmail`
- **Type:** On or off, with more settings
- **Default:** see below
- **Read more:** [Choose which emails you receive](../../using/notifications/email-preferences.md), [Set up the activity summary email](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md)

The default is:

- On
- Start sending summary email when user has been inactive for: 14 days
- Send summary email while user is inactive every: 14 days
- Stop sending summary email when user has been inactive for: 180 days

## Activity summary email batch limit {#activitySummaryEmailBatchLimit}

The activity summary emails are sent daily by default and this value controls how many emails are sent at a time.

- **Option ID:** `activitySummaryEmailBatchLimit`
- **Type:** A whole number, 10 or more
- **Default:** 100
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Set up the activity summary email](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Default email address](./basic.md#defaultEmailAddress)
- [Contact email address](./basic.md#contactEmailAddress)
- [Include full message text in watched thread/forum notification emails.](./threads-discussions-and-direct-messages.md#emailWatchedThreadIncludeMessage)
- [Include full message text in direct message notification emails.](./threads-discussions-and-direct-messages.md#emailConversationIncludeMessage)
- [Default email style](./appearance.md#defaultEmailStyleId)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Handle bounced and unsubscribe emails](../../installing/email/handle-bounced-email.md)
- [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md)
- [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md)
- [Set up outgoing email](../../installing/email/set-up-outgoing-email.md)
- [Set up the activity summary email](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
