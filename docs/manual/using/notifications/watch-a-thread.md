---
title: Watch a thread
description: Get alerts, and optionally emails, when a thread has new replies, and stop watching it.
type: how-to
covers:
  - feature:XF:watch-thread
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

When you watch a [thread](../../concepts/content/threads-and-posts.md), XenForo tells you when someone replies to it. You get an [alert](./read-your-alerts.md), a notice on the board, and an email as well if you ask for one. Watch a thread to follow a conversation you haven't joined, or one you don't want to check by hand. Any logged-in member can watch any thread they can read.

You may already be watching threads you've started or replied to, because XenForo can [watch content automatically](./watch-content-automatically.md).

## Steps

1. Open the thread.
2. Select **Watch**, above the posts. If the button says **Unwatch**, you're already watching the thread.
3. Under **Watch this thread...**, choose how to be told about replies:
   - **and receive email notifications**: an alert and an email.
   - **without receiving email notifications**: an alert only.
4. Select **Watch**.

After XenForo tells you about a reply, it doesn't tell you about more replies in that thread until you've read the latest posts. You aren't told about your own replies, or replies from members you [ignore](../profiles/ignore-a-member.md).

## Check that it worked

The button above the posts now says **Unwatch**, and the thread is in your [list of watched threads](./manage-watched-content.md).

If replies arrive but you get no alerts, check that **Replies to a watched thread** is selected in [your alert preferences](./alert-preferences.md). By default, XenForo also stops notifying members who haven't visited the board for 180 days, until they come back. Administrators can change this with an [email option](../../reference/options/email.md).

## Undo the change

Open the thread, select **Unwatch** above the posts, then select **Unwatch** again to confirm. If you reply to the thread later, XenForo may start watching it for you again, depending on your preferences.

To keep watching but turn the emails on or off, use [your list of watched threads](./manage-watched-content.md).

## Related

- [Watch a forum](./watch-a-forum.md): hear about every new thread in a forum
- [Stop emails from the links inside them](./stop-emails.md)
- [Choose which emails you receive](./email-preferences.md)
