---
title: Email goes to spam
description: Keep your board's email out of spam folders by proving it's yours and by emailing only people who want it.
type: troubleshooting
covers:
  - troubleshooting:XF:email-marked-spam
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Your [board](../../concepts/board/index.md) sends email, but it lands in members' spam or junk folders, or their mail server refuses it. The receiving service, such as Gmail, makes that decision. You can't overrule it, but you can prove that the email is really from you and stop sending email that people don't want. You need to be an [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Manage options** permission, and able to change your domain's DNS records.

:::note[XenForo Cloud]
On XenForo Cloud, DKIM and the handling of bounced emails are managed for you while you use the default **Email transport method**. If email goes to spam, [contact support](../../account/customer-area/contact-support.md). If you've [chosen another method](../../xenforo-cloud/email-on-xenforo-cloud.md), this page applies to you.
:::

## Before you start

To send test emails, you also need the **Perform checks and tests** permission. To read the server error log, you need **View logs**.

[Send a test email](../../installing/email/test-outbound-email.md) to an address at a large provider, such as Gmail, and note whether it goes to the inbox or to spam. Do the same after each fix. A DNS change can take up to a day to reach other servers.

## Use a sender address you control

Receiving services check whether the server that sent an email is allowed to use the sender's domain. If you send from a domain that isn't yours, such as a free mail address, through your own server, the check fails.

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Setup > Options > Email options**.
2. Set **Default email address** to an address at your own domain, or to the address of the mailbox you send through.
3. Select **Save**.

To undo the fix, enter the old address again.

## Allow your server to send for your domain

Sender Policy Framework (SPF) is a DNS record that lists the servers allowed to send email for your domain. You set it up with your DNS provider, not in XenForo.

1. Ask your host or email service which SPF record to use. Google's [Email sender guidelines](https://support.google.com/a/answer/81126) explain what large providers check.
2. Look for an existing `TXT` record on your domain that starts `v=spf1`. If there is one, note its value, then add to it, because a domain can have only one. If there isn't, add the record from step 1.

To undo the fix, put the old value back, or delete the record if you added it.

## Sign your email with DKIM

DomainKeys Identified Mail (DKIM) adds a signature that lets the receiving service check that an email came from your domain.

1. Ask your email service whether it already signs your email for your domain. If it does, skip this section.
2. Follow [Set up DKIM email authentication](../../installing/email/set-up-dkim.md).

If you've already set it up, check that **DKIM email authentication** in **Email options** says "XenForo is signing your outgoing emails with DKIM." If the option isn't there, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md). XenForo signs only email whose sender address is at exactly the domain you set up.

To undo the fix, select **Disable** under **DKIM email authentication**.

## Stop sending email that people don't want

Providers trust a sender less when its email goes to addresses that don't exist, or when people mark it as spam.

1. [Set up bounce handling](../../installing/email/handle-bounced-email.md), so that XenForo stops sending notifications to addresses that don't work.
2. In **Email options**, find **Unsubscribe email handling** and check that **Send unsubscribe requests via HTTP** is selected. Email apps can then show their own unsubscribe button, which people can use instead of marking the email as spam.
3. When you [email members](../../running/communication-and-seo/communication/email-members.md), keep **Only send to users opting to receive news and update emails** selected.

## If none of these fixed it

The server you send from may have a poor reputation, for example because someone else on it has sent spam. Ask your host, or send through an email service: see [Set up outgoing email](../../installing/email/set-up-outgoing-email.md).

If a mail server refuses your email, its reason is in the bounce message, or in **Logs > Errors > Server error log** in an entry that starts "Email to". Give that text to your host or email service.

## Related

- [How XenForo sends email](../../concepts/system/email.md)
- [Email isn't sending](./email-not-sending.md): when it doesn't arrive at all
- [Email to a member is bouncing](./email-bouncing.md)
