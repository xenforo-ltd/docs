---
title: You can't post or reply
description: Recognize locked threads, reply bans, flood limits and missing permissions.
type: troubleshooting
covers:
  - feature:XF:thread-closed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

You can read a [thread](../../concepts/content/threads-and-posts.md) or [forum](../../concepts/forums/index.md), but there's no reply box or **Post thread** button, or you get an error when you submit your message. The text on the page usually tells you why. You can fix some of these causes yourself. The others are up to the board's [moderators](../../moderating/concepts/moderators.md) and administrators.

## Log in

If a button says "You must log in or register to reply here." or "You must log in or register to post here.", you're browsing as a guest.

1. Select the button.
2. [Log in](../account/log-in.md), or [register an account](../account/register.md).

The reply box or **Post thread** button appears, unless one of the causes below applies too.

## Check for a notice about your account

Until your account is confirmed, you can do only what a guest can. Look for a notice at the top of the page:

| Notice | What to do |
| --- | --- |
| "Your account is currently awaiting confirmation." | [Confirm your email address](../account/confirm-your-email.md) |
| "Your account is currently awaiting approval by an administrator." | Wait for the email that tells you the decision |
| "Attempts to send emails to … have failed. Please update your email." | [Fix a bouncing email address](../account/fix-a-bouncing-email.md) |

When the notice has gone, you can post again.

## Check whether the thread is locked

If "Not open for further replies." appears above and below the posts, a moderator has locked the thread. Locked threads also have a padlock in the thread list. You can still read it, but only moderators who can lock and unlock threads can reply.

If you want to carry on the discussion, check the board's rules, then [start a new thread](./start-a-thread.md). If you think it was locked by mistake, [contact the board](../getting-around/contact-the-board.md). A moderator can [unlock it](../../moderating/threads/lock-a-thread.md).

## Wait between messages

If you see "You must wait at least 20 seconds before performing this action.", or another number, you've posted too soon after your last message. XenForo limits how quickly members can post. On a new board, the wait is 30 seconds between messages and 180 seconds between new threads.

1. Leave the page open, so you keep what you wrote.
2. Wait for the number of seconds shown.
3. Submit your message again.

Your message then appears in the thread. Administrators can change [both waits](../../reference/options/message.md) under **Setup > Options > Messages**, where the wait between new threads shows only in advanced mode. They can also exempt a [user group](../../concepts/groups-and-permissions/user-groups.md) with the **Bypass flood check** [permission](../../concepts/groups-and-permissions/permissions.md).

## Check for a reply ban or a missing permission

"You have insufficient privileges to reply here." or "You have insufficient privileges to post threads here." means that the board doesn't let you post in this place. There are three common reasons:

- **A [reply ban](../../moderating/threads/reply-ban-a-member.md):** a moderator has stopped you replying to this one thread, for a time or for good. You may have an [alert](../notifications/read-your-alerts.md) that says "You will be unable to reply to the thread", with the date it ends, or "You are no longer able to reply to the thread".
- **Your permissions:** in some forums, such as one for announcements, only certain members can post.
- **A closed forum:** an administrator has turned off posting in this forum for everyone.

If you can't reply, try replying to another thread in the same forum to find out which it is. If you can, it's probably a reply ban. A temporary one ends by itself. For anything else, contact the board.

If you run the board, [review the thread's reply bans](../../moderating/threads/manage-reply-bans.md), then [analyze the member's permissions](../../running/members/groups-and-permissions/analyze-permissions.md) for **Post replies** and **Post new thread** in that forum. [Limit who can post in a forum](../../running/members/groups-and-permissions/let-only-some-groups-post.md) says where to change them. To open a closed forum, [edit it](../../running/forums-and-content/nodes/edit-a-node.md), open **Advanced options**, select **Allow new messages to be posted in this forum** and save.

## Check whether your message was posted

If you submitted a message without an error but nobody else can see it, it's probably [awaiting approval](./content-awaiting-approval.md).

## If none of these fixed it

[Contact the board](../getting-around/contact-the-board.md). Include the address of the thread or forum, the exact message you see, and when it happened.

## Related

- [Moderator changes to your content](./warnings-and-moderator-changes.md)
- [Save and restore drafts](./save-drafts.md): get back a message you couldn't post
- [User states](../../concepts/members/user-states.md): what each account state stops a member doing
