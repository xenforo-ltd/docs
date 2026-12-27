---
title: Email settings in config.php
description: The config.php settings that turn email off, queue it, and control sendmail and SMTP connections.
type: reference
covers:
  - config:XF:enablemail
  - config:XF:enablemailqueue
  - config:XF:sendmailpath
  - config:XF:smtpkeepalivepingthreshold
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Email
sidebar_position: 6
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings turn [XenForo's email](../../concepts/system/email.md) off, or change how it leaves your server. They go in `src/config.php`, a file on the server: see [Edit config.php](./edit-config-php.md). Most boards don't need any of them. The usual email settings, such as the sender's address and the mail server, are in the admin control panel: see [Set up outgoing email](../email/set-up-outgoing-email.md).

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableMail']` | `true` | `false` stops all outgoing email. |
| `$config['enableMailQueue']` | `true` | `false` sends every email at once instead of queuing it to send in the background. |
| `$config['sendmailPath']` | `null` | The command that hands email to the server's mail program. |
| `$config['smtpKeepAlivePingThreshold']` | `9` | How many seconds an SMTP connection can be idle before XenForo checks that it's still open. |

## Turning off all email

Set `enableMail` to `false` on a [test copy of your board](../back-up-and-move/create-a-test-copy.md), so that it can't email your real members:

```php
$config['enableMail'] = false;
```

While it's off:

- Every page of the admin control panel shows a warning that starts "Mail has been disabled via config.php."
- XenForo discards each email as if it had been sent. Turning email back on doesn't send the ones you missed.
- [Test outbound email](../email/test-outbound-email.md) still reports success, but nothing arrives.
- XenForo stops checking the mailboxes for [bounced and unsubscribe emails](../email/handle-bounced-email.md).

## Sending without the queue

XenForo normally puts notifications and other email that isn't urgent in the [job queue](../../concepts/system/background-jobs.md), and sends them in the background. With `enableMailQueue` set to `false`, it sends each one as soon as it's created, usually while the page that caused it loads. That page takes longer, and an email that fails isn't tried again. Email that's already in the queue is still sent.

If the queue isn't sending email, fix that instead: see [Scheduled jobs aren't running](../../troubleshooting/errors/jobs-not-running.md).

## The sendmail command

`sendmailPath` applies only when **Email transport method** (under **Setup > Options > Email options**) is set to **PHP built-in mail system**, and not on a Windows server. If you leave it at `null`, XenForo uses the `sendmail_path` setting from PHP's own configuration. If that's empty too, it runs `/usr/sbin/sendmail -t -i`.

Set it when your server's mail program is somewhere else:

```php
$config['sendmailPath'] = '/usr/local/bin/sendmail -t -i';
```

XenForo adds `-t` if the command has neither `-t` nor `-bs`. It also removes a sender address given with `-f`, because it sets that itself.

## Idle SMTP connections

SMTP is the method that sends email through a mail server you name. When XenForo sends several emails in a row, it keeps one connection open. If more than `smtpKeepAlivePingThreshold` seconds have passed since the last email, it checks the connection before it sends the next one.

Lower the number if your mail server closes idle connections sooner than that and you see connection errors in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md). A value of `0` doesn't turn the check off: it makes XenForo wait 100 seconds instead.

This setting also applies when you send through a Google or Microsoft account.

## Related

- [Email setup](../email/index.md)
- [Email isn't sending](../../troubleshooting/email/email-not-sending.md)
- [Email options](../../reference/options/email.md): the email settings in the admin control panel
