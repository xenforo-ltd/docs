---
title: Email setup
description: Set up how your board sends email, sign it with DKIM, and handle bounces and unsubscribes.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Your board sends email to confirm new accounts, reset passwords and tell members about replies. A new board tries to send it through the mail program on its own server. These pages are for administrators who need to check that this works, send email another way, or make it more reliable. For the background, see [How XenForo sends email](../../concepts/system/email.md).

:::note[XenForo Cloud]
On XenForo Cloud, bounces, unsubscribe requests and DKIM settings are managed for you while your board uses the default **Email transport method**. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Send email

- [Set up outgoing email](./set-up-outgoing-email.md): choose the sender address, and send through your server, an SMTP service, or a Google or Microsoft account
- [Test outbound email](./test-outbound-email.md): send yourself a test message

## Make delivery more reliable

- [Set up DKIM email authentication](./set-up-dkim.md): sign your email with DomainKeys Identified Mail (DKIM), so receiving servers can check that it came from your domain
- [Handle bounced and unsubscribe emails](./handle-bounced-email.md): stop sending to addresses that don't work, and to members who ask you to stop

## Related

- [Email problems](../../troubleshooting/email/index.md): email that isn't sending, goes to spam or bounces
- [Email options](../../reference/options/email.md): every email option and its default
- [Email settings in config.php](../config/email.md): turn all email off, or change how the server sends it
