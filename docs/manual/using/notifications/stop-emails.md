---
title: Stop emails from the links inside them
description: Use the unsubscribe links in notification emails to stop one kind of email or all of them.
type: how-to
covers:
  - feature:XF:stop-emails
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Emails that XenForo sends about activity on a board have links at the end for turning them off. Use them when you want fewer emails, or none, without looking for the setting. Anyone who receives these emails can do this, and you don't need to log in.

Emails about your account, such as password resets, don't have these links and can't be turned off. If another kind of email has no links, change [your email preferences](./email-preferences.md) instead.

## Steps

1. Open an email of the kind you want to stop, and go to the end of it.
2. Select one of the two links. The first stops that kind of email, such as **disable emails from this thread**, **disable direct message emails** or **unsubscribe from this mailing list**. The second is **disable all emails**.
3. The **Stop email notifications** page opens on the board. If it shows choices under **Confirm action**, select one:
   - The first choice is for what the email was about. For a [thread](../../concepts/content/threads-and-posts.md) or [forum](../../concepts/forums/index.md) that you [watch](./watch-a-thread.md), it starts "Stop notification emails from".
   - **Stop notification emails from all threads** covers every thread and forum you watch now. It appears if the email was about a watched thread or forum.
   - The choice that starts "Stop all emails from", followed by the board's name, stops everything in the list below.
4. Select **Stop emails**.

Stopping all emails turns off:

- emails about threads, forums and other content you watch, and about any you [watch automatically](./watch-content-automatically.md) later
- emails about new [direct messages](../direct-messages/index.md)
- news emails from the board's administrators, and the activity summary
- for moderators, emails about reported content and content awaiting approval

You keep watching the same content, and you still get [alerts](./read-your-alerts.md), the notices on the board itself.

The narrower choices don't change automatic watching. If emails start again after you post in another thread, change [Watch content automatically](./watch-content-automatically.md).

### Use your email app's unsubscribe button

Some email apps show their own unsubscribe button beside a board's emails. With XenForo's default settings, it stops all the emails listed above at once, not only the kind you opened. The exception is direct message emails, which stop only if you use the button on one of those. XenForo then sends you an email to confirm the change.

## Check that it worked

The page shows "Your email notification selections have been updated." If you see "This link could not be verified. Please try from another link." instead, your account's email address may have changed since the email was sent. Use a more recent email, or [change your email preferences](./email-preferences.md) on the board.

## Undo the change

Log in to the board, then turn emails back on where you stopped them:

- For threads and forums, use **Enable email notification** in [your lists of watched content](./manage-watched-content.md).
- For content you'll watch later, change [Watch content automatically](./watch-content-automatically.md).
- For direct messages, news and the activity summary, change [your email preferences](./email-preferences.md).
- For moderator emails, [choose your moderator notifications](../../moderating/basics/moderator-email-notifications.md).

## Related

- [Choose your alerts](./alert-preferences.md)
- [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md): for administrators, how unsubscribe requests are handled
