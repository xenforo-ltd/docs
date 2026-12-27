---
title: Test outbound email
description: Send a test message from your board, and find the reason in the server error log if it fails.
type: how-to
covers:
  - acp-task:XF:test-outbound-email
  - acp-navigation:XF:testOutboundEmail
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Send a test message from your board to check that its email works. Do this after you [set up outgoing email](./set-up-outgoing-email.md), or when members say they aren't getting email. You need to be an administrator with the **Perform checks and tests** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Have a mailbox you can open. One outside your own domain is the better test, because your members' addresses are outside it too.
- To see why a test failed, you also need the **View logs** admin permission.

## Steps

1. In the admin control panel, go to **Tools > Checks and tests > Test outbound email**.
2. In **Email**, enter the address to send to. XenForo suggests your own.
3. Look at **Email transport class**, which shows how the message will be sent. If you use an SMTP server, or a Google or Microsoft account, it includes the server's host name and port. If it ends in `SendmailTransport`, your board uses the PHP built-in mail system.
4. Select **Run test**.

## Check that it worked

XenForo shows "The email was sent successfully with no errors." This means the mail server or program accepted the message, not that it was delivered. Open the mailbox and look for a message with the subject "Outbound email test from" and your board's title. If it isn't in the inbox, check the spam folder.

What to do next depends on what you see:

- **No success message.** The page reloads without saying that the test failed. Check the address you entered, then go to **Logs > Errors > Server error log** and open the entry that starts "Email to", followed by that address. It gives the reason, such as a refused login or connection.
- **A success message, but no email.** Select **Expand log details** to see any exchange with the mail server. With the PHP built-in mail system, XenForo may not learn of an error, so check your server's email log or ask your host. If the email went to spam, see [Email goes to spam](../../troubleshooting/email/email-goes-to-spam.md).
- **The test arrives, but other email doesn't.** XenForo sends the test at once, but sends most other email in the background. See [Email isn't sending](../../troubleshooting/email/email-not-sending.md).

## Related

- [Email isn't sending](../../troubleshooting/email/email-not-sending.md)
- [Set up DKIM email authentication](./set-up-dkim.md)
- [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md)
