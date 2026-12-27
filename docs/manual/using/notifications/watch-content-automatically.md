---
title: Watch content automatically
description: Choose whether threads you create or reply to are watched for you, with or without email.
type: how-to
covers:
  - feature:XF:auto-watch
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

XenForo can start watching a [thread](../../concepts/content/threads-and-posts.md) for you when you create it or reply to it, so you hear about new replies without selecting **Watch** each time. You get an [alert](./read-your-alerts.md) (a notice on the board) and, if you want, an email. Every member can change this for their own account. On a board with XenForo's default settings, new accounts start with both kinds of watching and their emails turned on.

## Steps

1. Select your username (on a narrow screen, your avatar) at the top of the page to open the [account menu](../getting-around/account-menu.md), then select **Preferences**.
2. Under **Content options**, select or clear each of these:
   - **Automatically watch content you create...**: threads you start.
   - **Automatically watch content you interact with...**: threads you reply to. Reading a thread or reacting to a post doesn't count.
3. Under each one you've selected, select **and receive email notifications** to get emails as well as alerts, or clear it to get alerts only.
4. Select **Save**.

The change applies to what you create or reply to from now on. Threads you already watch stay as they are, even if you reply to them again in the reply box below the posts. To change those, see [Manage watched threads and forums](./manage-watched-content.md).

If the board has XenForo Media Gallery or XenForo Resource Manager, these settings apply there too. Adding media or an album counts as creating content. Commenting on someone else's media or album, or downloading their resource, counts as interacting with it.

### Choose differently for one thread

When you [start a thread](../posting/start-a-thread.md) on the full form, **Watch this thread...** and **and receive email notifications** are under **Options**. They start with your preferences, and what you choose there applies only to that thread.

For a thread that already exists, use the [**Watch** or **Unwatch** button](./watch-a-thread.md) above the posts.

## Check that it worked

XenForo shows "Your changes have been saved." To see the effect, the next time you reply to a thread you aren't watching, reload the page. The button above the posts says **Unwatch** if automatic watching is on for replies, or **Watch** if it's off.

## Related

- [Watch a forum](./watch-a-forum.md): hear about threads you haven't posted in
- [Choose your alerts](./alert-preferences.md)
- [Choose which emails you receive](./email-preferences.md)
- [Configure registration](../../running/members/registration-and-login/configure-registration.md): for administrators, how to choose the settings new accounts start with
