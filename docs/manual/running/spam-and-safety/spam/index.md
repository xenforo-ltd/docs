---
title: Stop spam
description: How XenForo's spam tools fit together, then how to set up spam checks, CAPTCHA and the spam cleaner and review what they caught.
type: explanation
covers:
  - concept:XF:spam-management
  - concept:XF:spam-cleaner-limits
replaces:
  - /manual/configuration/spam
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Spammers join boards to post advertising and harmful links, often with automated programs called bots. XenForo has tools to stop them registering, catch their messages, and remove what gets through. Administrators set these tools up in the [admin control panel](../../system/admin-control-panel/index.md). Moderators use them on the [board](../../../concepts/board/index.md).

If a spammer is posting now, start with [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md). If many spam accounts are registering, see [If spam accounts are flooding in](#if-spam-accounts-are-flooding-in).

## How the tools fit together

Each tool works at a different point, so what one misses, another can catch:

- **When someone registers.** A CAPTCHA asks them to pass a test that's hard for a bot. A timer refuses forms sent faster than a person could fill them in. XenForo also looks up the person's details in lists of known spammers.
- **When a new member posts.** XenForo can compare a member's first few messages with phrases you choose, and send them to Akismet, a spam detection service.
- **When a check isn't sure.** The account or message waits in the [approval queue](../../../moderating/approvals/index.md), a list where moderators approve or refuse it. Clear cases can be refused automatically.
- **When spam gets through.** The spam cleaner bans the spammer and removes everything they posted in one step.

A new board already uses a CAPTCHA (hCaptcha), the registration timer and the Stop Forum Spam list of known spammers. Messages aren't checked until you add spam phrases or an Akismet key.

## If spam accounts are flooding in

Stop new ones first, then remove the ones you have:

- **Hold every new account.** Go to **Setup > Options > User registration** and select **Enable manual approval**. New accounts then can't do more than a guest until a moderator approves them. To stop registrations completely for a while, clear **Enable registration** instead. See [Configure registration](../../members/registration-and-login/configure-registration.md).
- **Change the CAPTCHA.** The bots may be passing the one you use. [Choose another type](./set-up-captcha.md), such as questions you write yourself.
- **Make the registration checks stricter.** [Lower the number of warning flags](./set-up-spam-checks.md#check-registrations) that hold or reject a registration.
- **Remove the accounts.** [Batch update members](../../members/users/batch-update-members.md) can ban or delete them all at once, for example everyone who joined this week and has never posted. Check the list of matches first, because genuine new members can be in it. Deleting an account leaves its posts, so [use the spam cleaner](../../../moderating/members/clean-up-a-spammer.md) on accounts that have posted.

When it's over, turn off manual approval if you don't want to keep it. Accounts that are already waiting still need a decision.

## Who is checked

The registration checks apply to everyone who creates their own account. Message checks apply to guests, and to members until they have posted 5 [messages](../../../concepts/content/threads-and-posts.md), a number you can change. Administrators, moderators and anyone with the **Bypass spam check** [permission](../../../concepts/groups-and-permissions/permissions.md) skip them.

## Who the spam cleaner can be used on

Using the spam cleaner needs the **Use the spam cleaner** permission. It can remove everything a member has written, so XenForo limits it to accounts that look like a spammer's: recent, with little activity. By default, it's available only for a member who:

- has 30 messages or fewer;
- registered in the last 30 days;
- has a [reaction score](../../../concepts/content/reactions.md) of 5 or less.

The member must meet all three limits. This protects an established member from a mistake. You can [change the limits or turn them off](./configure-the-spam-cleaner.md).

Whatever the limits, the cleaner never works on administrators, moderators, guests or your own account. When it isn't available for a member, the **Spam** link below their posts doesn't appear. For an established member who starts posting spam, [ban them](../../../moderating/members/ban-a-member.md) and [delete their threads](../../../moderating/threads/delete-threads.md) and [posts](../../../moderating/posts/delete-posts.md) instead.

## Remove spam

- [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md)
- [Configure the spam cleaner](./configure-the-spam-cleaner.md): choose what it does and who it can be used on
- [Undo a spam cleaner action](./undo-a-spam-cleaner-action.md): when the member wasn't a spammer

## Block spam

- [Set up spam checks](./set-up-spam-checks.md): check registrations and messages
- [Set up CAPTCHA](./set-up-captcha.md)
- [Add a Q&A CAPTCHA question](./add-a-qa-captcha-question.md): use questions you write yourself

## See what was caught

- [View the spam trigger log](./view-the-spam-trigger-log.md): what the checks held or refused, and why
- [View the rejected user log](./view-the-rejected-user-log.md): registrations that were turned down

## Related

- [Work through the approval queue](../../../moderating/approvals/approval-queue.md)
- [Ban, discourage and warn members](../bans-and-warnings/index.md): for members who break the rules but aren't spammers
- [Configure registration](../../members/registration-and-login/configure-registration.md): approve every new member by hand
- [Spam management options](../../../reference/options/spam-management.md)
