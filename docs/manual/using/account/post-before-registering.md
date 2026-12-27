---
title: Post before registering
description: Write a post or thread as a guest and have it published once you register or log in.
type: how-to
covers:
  - feature:XF:post-before-registering
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Some boards let guests (visitors who aren't logged in) write a [thread or a reply](../../concepts/content/threads-and-posts.md) first and register afterward. XenForo keeps what you wrote and publishes it once your account is ready. It's off unless an administrator [turns it on](../../running/members/registration-and-login/configure-registration.md).

You can tell from the page. If the board has it on, there's a reply box under a thread, or a **Post thread** button in a [forum](../../concepts/forums/index.md) (in some forums, **Post question** or **Post article**), even though you're not logged in. If you see "You must log in or register to reply here." or "You must log in or register to post here." instead, register or log in first.

A reply box or **Post thread** button can also mean that the board lets guests post directly. If you're asked for a **Name** before you post, that's the case: your message is posted under that name, without an account.

## Before you start

- Stay in the same browser, don't close it, and don't leave it idle for more than four hours before you've registered or logged in. Otherwise, XenForo can't connect what you wrote to your account.
- XenForo keeps only the last thing you wrote. If you write something else before registering, it replaces the first.
- You can't attach files until you have an account.

## Steps

1. Write your reply under the thread, or select **Post thread** in the forum and fill in the form.
2. Select **Post reply** or **Post thread**. Nothing is published yet. The registration page opens with a message that starts "Thanks for your contribution."
3. [Register an account](./register.md). If you already have one, select **Login** in the message and log in.
4. If the board asks you to, [confirm your email address](./confirm-your-email.md). If it approves new members by hand, wait for approval. Your content is published after that. If registering, confirming and approval take more than 21 days from when you wrote it, XenForo deletes what you wrote.

## Check that it worked

You get an [alert](../notifications/read-your-alerts.md) saying that your thread was created or your reply was submitted, with a link to it. If your account was ready straight away, or once you confirmed your email address, the page also has a **View your content** button.

Your content can still be [held for a moderator](../posting/content-awaiting-approval.md), like any other post.

If the alert says "Unfortunately, the content you created prior to registering could not be automatically submitted.", XenForo couldn't publish it, for example because the thread was locked in the meantime. The text isn't kept, so write it again. For something long, save a copy before you register.

## Undo the change

Before you register, you can leave the registration page and nothing is published. After it's published, you can [delete your post or thread](../posting/delete-your-post.md) if the board allows it.

## Related

- [Reply to a thread](../posting/reply-to-a-thread.md)
- [Start a new thread](../posting/start-a-thread.md)
- [You can't post or reply](../posting/cant-post-or-reply.md)
