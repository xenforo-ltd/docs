---
title: Send an email
description: Send an email from an add-on with the mailer and an email template.
type: how-to
covers:
  - extension-point:XF:send-email
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

XenForo's mailer sends an email from a [template](../../../manual/concepts/styles-and-languages/templates.md), with the sender, mail server and design that the administrator set up. As an add-on developer, use it whenever your add-on sends email, such as to say that a report is ready. For news about content that members watch, [use a notifier service](./notify-watchers.md), which calls the mailer for each member.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Check that your board can send email: [test outbound email](../../../manual/installing/email/test-outbound-email.md).
- Have something to send. The example emails a member about a report, `$report`, which has a `title` and a public page at the route `demo-reports`.

## Steps

### Create the email template

1. Create a template of the type `email`. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:template Demo/Example:email:demo_example_report_ready
   ```

2. Open `src/addons/Demo/Example/_output/templates/email/demo_example_report_ready.html`, and add the subject and body:

   ```html
   <mail:subject>
       {{ phrase('demo_example_report_ready_subject', {'title': $report.title}) }}
   </mail:subject>

   {{ phrase('demo_example_report_ready_body_html', {'username': $xf.toUser.username}) }}

   <p><a href="{{ link('canonical:demo-reports', $report) }}" class="button">{{ phrase('demo_example_view_report') }}</a></p>
   ```

   - Everything outside `<mail:subject>` is the HTML body. XenForo puts it in the standard email layout and makes the plain text version from it. To write the plain text yourself, add it in `<mail:text>`.
   - Start each link with `canonical:`, which gives the full URL.
   - `$xf.toUser` is the recipient. `$xf.visitor` isn't available, because the reader isn't visiting the board.

3. [Add the phrases](../templates/add-a-phrase.md) `demo_example_report_ready_subject`, which takes `{title}`, `demo_example_report_ready_body_html`, which takes `{username}`, and `demo_example_view_report`. XenForo uses the recipient's language for them.

### Send the email

Pass the member, the template's name and its variables to a new mail object:

```php
if ($user->email && $user->user_state == 'valid' && !$user->is_banned)
{
    \XF::mailer()->newMail()
        ->setToUser($user)
        ->setTemplate('demo_example_report_ready', [
            'report' => $report,
        ])
        ->queue();
}
```

The mailer doesn't check the member's account. The condition leaves out members with no email address, who haven't confirmed it, whose email is bouncing or who are banned.

`queue()` renders the email now and sends it from a [background job](../../concepts/data/job-queue.md), so the member who caused it doesn't wait for the mail server. Use `send()` only when you need the result at once: an empty return value means that sending failed.

### Send to an address without an account

Use `setTo()` with the address and an optional name. There's no `$xf.toUser` then, and the language is the current visitor's unless you set one. This uses the board's default language:

```php
\XF::mailer()->newMail()
    ->setTo($email, $name)
    ->setLanguage(\XF::app()->language(\XF::options()->defaultLanguageId))
    ->setTemplate('demo_example_invitation', ['invitation' => $invitation])
    ->queue();
```

To have replies go somewhere other than the board's sender address, add `->setReplyTo($email, $name)`.

### Change how all email is sent

To change the mailer itself, or replace the way email leaves the server, listen to the `mailer_setup` or `mailer_transport_setup` [code event](../../reference/code-events/templates-and-content.md).

## Check that it worked

Run the code for an account whose mailbox you can open. The email arrives with your subject, in the board's email layout.

If it doesn't, look for an entry that starts "Email to" in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md). A failed email causes no error on the page. With [`enableMail`](../../../manual/installing/config/email.md) set to `false`, nothing is sent and nothing is logged.

## Undo the change

Remove the call, then delete the template and its phrases. An email that has been sent can't be taken back.

## Related

- [Add an email stop handler](./add-an-email-stop-handler.md): add links that stop this kind of email
- [Create a job](../jobs-and-commands/create-a-job.md): send to many members without a slow page
- [Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md)
- [How XenForo sends email](../../../manual/concepts/system/email.md)
