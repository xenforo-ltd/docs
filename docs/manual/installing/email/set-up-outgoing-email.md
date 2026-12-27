---
title: Set up outgoing email
description: Choose how XenForo sends email (PHP mail, SMTP, or a Google or Microsoft account) and set it up.
type: how-to
covers:
  - acp-task:XF:setup-email
replaces:
  - /manual/configuration/email
  - /manual/configuration/options-list/email
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

XenForo sends email to confirm accounts, reset passwords and notify members. Choose which address that email comes from, and the email transport method: how it leaves your board. Do this when you set up a board, or when its email isn't arriving. You need to be an administrator with the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

Decide which method to use. With OAuth, XenForo can use a Google or Microsoft account without storing its password.

| Method | Use it when | What you need |
| --- | --- | --- |
| **PHP built-in mail system** | Your server can already send email. This is the default. | Nothing more |
| **SMTP** | You have an email service or mailbox that accepts email from other software over SMTP, the standard protocol for sending email. | Its host name, port, username and password |
| **Google OAuth** | You want to send through a Google account. | Access to that account and to Google's Developer Console |
| **Microsoft OAuth** | You want to send through a Microsoft work or school account. | Access to that account and to the Microsoft Azure Portal |

If your board already uses SMTP, Google or Microsoft, make sure you have those details elsewhere. Changing the method erases them from XenForo.

:::note[XenForo Cloud]
On XenForo Cloud, some email options aren't shown while you use the default method. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Steps

Start with the sender details. If you're keeping the PHP built-in mail system, they're all you need to set.

### Set the sender details

1. In the admin control panel, go to **Setup > Options > Email options**.
2. In **Default email address**, enter the address your board's email comes from. Use one at your own domain, or the address of the mailbox you send through. With any other, such as a free address sent through your own server, email is [likely to go to spam](../../troubleshooting/email/email-goes-to-spam.md).
3. In **Contact email address**, enter the address where you want to receive messages about the board, such as those from its contact form.
4. If you want a sender name other than your board's title, enter it in **Default email sender name**.
5. Select **Save**. Do this before you change the method, which reloads the page.

### Send through an SMTP server

1. In **Setup > Options > Email options**, under **Email transport method**, select **Change**.
2. Choose **SMTP**, then select **Continue**.
3. In **Host**, enter the server's host name and port.
4. If the server needs a login, set **Authentication** to **Username and password** and enter both. XenForo never shows the saved password, so enter it again each time you change these settings.
5. Choose the encryption your email service asks for:
   - For SSL/TLS, select **Use SSL/TLS**.
   - For STARTTLS, leave **Use SSL/TLS** clear. XenForo uses STARTTLS when the server supports it. To refuse to send without it, select **Require STARTTLS**.
6. Select **Save**.

### Send through a Google or Microsoft account

1. In **Setup > Options > Email options**, under **Email transport method**, select **Change**.
2. Choose **Google OAuth** or **Microsoft OAuth**, then select **Continue**. XenForo shows a redirect URL, the address the provider sends you back to.
3. In another browser tab, create the credentials: a web application in [Google's Developer Console](https://console.developers.google.com/), or [an application registered with Microsoft](https://learn.microsoft.com/en-us/azure/active-directory/develop/quickstart-register-app#register-an-application). Add XenForo's redirect URL to it.
4. Copy the client ID and secret into **Client ID** and **Client secret** in XenForo, then select **Continue**.
5. Log in to the account you want to send from, and approve the request. The provider returns you to XenForo.

## Check that it worked

**Email transport method** shows the method you chose. Then go to **Tools > Checks and tests > Test outbound email** and [send yourself a test message](./test-outbound-email.md). This needs the **Perform checks and tests** admin permission.

## Undo the change

Select **Change** under **Email transport method** and choose the earlier method. To return to SMTP, Google or Microsoft, enter its details again.

## Related

- [Set up DKIM email authentication](./set-up-dkim.md)
- [Handle bounced and unsubscribe emails](./handle-bounced-email.md)
- [Email isn't sending](../../troubleshooting/email/email-not-sending.md)
- [Email options](../../reference/options/email.md)
