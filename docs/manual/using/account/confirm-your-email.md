---
title: Confirm your email address
description: Follow the confirmation link, resend it if it did not arrive, and understand what an account awaiting approval can do.
type: how-to
covers:
  - feature:XF:confirm-email
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

When you register, most boards email you a link to confirm that the address is yours. You may have to do it again when you [change your email address](./change-your-email.md). Some boards also have a person approve each new member. Until both are done, you can log in, but you can do only what a guest (a visitor who isn't logged in) can. On most boards, that means reading but not posting.

## Before you start

You need to be able to open the mailbox of the address you gave the board.

## Steps

1. Find the email. Its subject is the board's name followed by "Account confirmation required". If it isn't in your inbox, check your spam folder.
2. In the email, select **Confirm your email**. You can do this on any device, whether or not you're logged in there.

The link works for three days.

### Send the email again

If the email didn't arrive or the link is too old, ask for another one.

1. [Log in](./log-in.md) to the board. A notice says "Your account is currently awaiting confirmation." and shows the address the email was sent to.
2. If the address is wrong, select your username (on a narrow screen, your avatar) at the top of the page, then **Account details**. Select **Change** beside **Email**, correct the address and enter your password. When you save, XenForo sends an email to the new address, so you can skip the next step. If your account has no password, because you registered with a [connected account](./log-in-with-a-connected-account.md), you can't change the address: [contact the board](../getting-around/contact-the-board.md).
3. If the address is right, select **Resend confirmation email** in the notice, then **Resend email**. If the last email was sent less than an hour ago, you may have to pass a CAPTCHA, a short test that tells people from automated programs.

Use the newest email. Links in earlier ones stop working.

## Check that it worked

The link opens a page that says your email has been confirmed. The notice about confirmation is gone from the board, and you can use your account. If the board also approves new members by hand, a notice about approval appears instead.

If you see "Your email address could not be confirmed. Please use the resend confirmation option and follow the instructions.", the link has expired or been replaced. [Send the email again](#send-the-email-again).

### Wait for approval

While your account waits, a notice says "Your account is currently awaiting approval by an administrator. You will receive an email once a decision has been made." There's nothing you need to do, and you can't change your email address during this time.

When your account is approved, the notice disappears and you can use the board as a member. If it's rejected, the board shows "Your account has been rejected." in place of its pages, with the reason if one was given.

An existing member who confirms a changed address doesn't need approval again.

## Related

- [User states](../../concepts/members/user-states.md): every state an account can be in, and what each one stops you doing
- [Contact the board](../getting-around/contact-the-board.md): if no email arrives or approval takes too long
- [Fix a bouncing email address](./fix-a-bouncing-email.md): when a different notice says that email to you is failing
- [Resend a member's confirmation email](../../running/members/users/resend-a-confirmation-email.md): for administrators
