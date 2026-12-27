---
title: Choose moderator email notifications
description: Choose whether you're emailed about new reports and content waiting for approval.
type: how-to
covers:
  - mod-action:XF:moderator-notifications
  - feature:XF:moderator-preferences
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

XenForo can email you when someone [reports](../reports/index.md) content or a member, and when something needs [approval](../approvals/index.md). It's useful if you don't visit the board every day. Every [moderator](../concepts/moderators.md) chooses for themselves, and both emails are off until you turn them on.

## Steps

1. Select your username (on a narrow screen, your avatar) at the top of the page, then select **Preferences**.
2. Under **Moderator options**, select the emails you want:
   - **Receive email when content is reported**: an email for each report. It contains what was reported and the reason the member gave.
   - **Receive email when content is pending approval**: an email for each item that's held, such as a post or a new member.
3. Select **Save** at the bottom of the page.

You're emailed only about what you have permission to deal with. For example, a moderator of one [forum](../../concepts/forums/index.md) isn't emailed about posts in the others.

Some things never send one of these emails:

- **Username changes** waiting for approval. Look for them in the [approval queue](../approvals/approval-queue.md).
- **Reports**, if your board [sends them to a forum](../reports/reports-in-a-forum.md) as threads. [Watch that forum](../../using/notifications/watch-a-forum.md) to be emailed about them instead.

## Check that it worked

The board shows "Your changes have been saved." The next time something is reported or held, you get an email whose subject starts with "Reported content:" or "Content awaiting approval:".

## Undo the change

Clear the checkboxes and save again. You can also use the link at the end of one of the emails, **disable report notification emails** or **disable approval notification emails**. Don't choose **disable all emails** unless you want to stop the board's other notifications too.

## Related

- [Use the staff bar](./staff-bar.md): see what's waiting while you're on the board
- [Stop emails from the links inside them](../../using/notifications/stop-emails.md)
- [Choose which emails you receive](../../using/notifications/email-preferences.md): emails that aren't about moderating
