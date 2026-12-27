---
title: Email isn't sending
description: Find out why members aren't getting email from your board, and fix the settings, the queue or their account.
type: troubleshooting
covers:
  - troubleshooting:XF:email-not-sending
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Members aren't getting email from your [board](../../concepts/board/index.md), such as password resets or notifications of replies. The cause can be a setting, the connection to your mail server, the queue that sends notifications, or one member's account. An [administrator](../../concepts/groups-and-permissions/administrators.md) can find out which. If email does arrive but in the spam folder, see [Email goes to spam](./email-goes-to-spam.md).

## Before you start

You need these administrator permissions: **Perform checks and tests** to send a test, **View logs** to see why it failed, **Manage options** to change email settings, and **Manage users and moderators** to check a member's account. To edit `config.php`, you also need access to the files on your server.

## Turn email back on

Open any page of the [admin control panel](../../running/system/admin-control-panel/index.md). If you see "Mail has been disabled via config.php.", someone has turned off all email, which is common on a test copy of a board.

:::note[XenForo Cloud]
On XenForo Cloud, you can't edit `config.php`. If you see this message, [contact support](../../account/customer-area/contact-support.md).
:::

1. If this is your live board, [edit `src/config.php`](../../installing/config/edit-config-php.md) on the server.
2. Remove the line `$config['enableMail'] = false;`, then save the file.

The message disappears. XenForo doesn't send the emails it missed. To undo the fix, put the line back.

## Fix the way your board sends email

1. Go to **Tools > Checks and tests > Test outbound email**, enter your own address and select **Run test**.
2. If you see "The email was sent successfully with no errors.", check your inbox and spam folder. If the test arrives in your inbox, your settings work, so go to the next section. If it's in the spam folder, see [Email goes to spam](./email-goes-to-spam.md).
3. If the page reloads without that message, the test failed. Go to **Logs > Errors > Server error log** and open the latest entry that starts "Email to". It gives the reason, such as a refused login or connection.
4. Go to **Setup > Options > Email options**. Before you change to a different method, note the old settings, because XenForo erases them. Then correct the settings under **Email transport method**, which decides how email leaves your board. [Set up outgoing email](../../installing/email/set-up-outgoing-email.md) explains each method.
   - **The login was refused.** Enter the username and password again, or connect your Google or Microsoft account again.
   - **The connection failed.** Check the host name, port and encryption with your email service. If they're right, ask your host whether the server blocks outgoing connections to that port.
   - **The test succeeded but never arrived**, and the method is **PHP built-in mail system**. XenForo can't always tell when your server fails to deliver a message. Ask your host to check the server's email log, or use **SMTP** with an email service instead.

Run the test again. It has worked when the email arrives. To undo the fix, enter the old settings again.

On XenForo Cloud, [contact support](../../account/customer-area/contact-support.md) if the test fails with the default method.

## Get notifications moving again

This is the likely cause if the test and password resets arrive, but notifications of replies don't. XenForo sends notifications as [background jobs](../../concepts/system/background-jobs.md), so they stop when jobs stop.

1. Open the first page of the admin control panel. With the **View server information** permission, you may see "There are scheduled jobs outstanding which have not run. Jobs may not be getting triggered when expected."
2. If you do, follow [Scheduled jobs aren't running](../errors/jobs-not-running.md).

Waiting emails go out once jobs run again.

## If only registration emails are missing

XenForo sends these as soon as someone registers, with the same settings as the test email. If the test arrives, find out whether XenForo sent one at all.

1. Go to **Setup > Options > User registration**. Under **Registration setup**, check that **Enable email confirmation** is selected. Without it, new members don't get a confirmation email. The welcome email is a separate option, **New user welcome**.
2. [Find a member](../../running/members/users/find-a-member.md) who didn't get the email, and look at **User state**:
   - **Awaiting email confirmation:** XenForo tried to send it. Look for an entry that starts "Email to" in the server error log. If there isn't one, ask the member to check their spam folder, then [send it again](../../running/members/users/resend-a-confirmation-email.md).
   - **Awaiting approval:** a moderator has to [approve the member](../../moderating/approvals/approve-new-members.md). If a [spam check](../../running/spam-and-safety/spam/set-up-spam-checks.md) held the registration, XenForo didn't send a confirmation email, and approving the member makes one unnecessary.
   - **Valid:** the member doesn't need to confirm. For example, they registered with a [connected account](../../running/members/registration-and-login/configure-a-connected-account-provider.md) that had already checked their address.

To check, register a test account with an address of your own.

## Check one member's account

If only one member has the problem, look at their account.

1. Go to **Users > Search for users** and [find the member](../../running/members/users/find-a-member.md).
2. Check **Email** for typing mistakes. If you correct it, select **Save**. To check the address, send a test to it from **Test outbound email**.
3. Check **User state**. If it isn't **Valid**, the member gets no notification emails. If it's **Email invalid (bounced)**, see [Email to a member is bouncing](./email-bouncing.md). [User states](../../concepts/members/user-states.md) explains the others.
4. Ask the member to check their spam folder and [the emails they've chosen to receive](../../using/notifications/email-preferences.md).

XenForo normally sends one email about a watched [thread](../../concepts/content/threads-and-posts.md), then no more until the member has read it. A member who gets the first email but not the rest doesn't have a problem.

## If none of these fixed it

Note which emails arrive and which don't, your email transport method, and the server error log entry that starts "Email to". Remove any passwords, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [How XenForo sends email](../../concepts/system/email.md)
- [Test outbound email](../../installing/email/test-outbound-email.md): what each result means
- [Email settings in config.php](../../installing/config/email.md)
