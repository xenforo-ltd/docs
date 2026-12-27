---
title: Register an account
description: Create a member account, including any custom fields, CAPTCHA and terms agreement the board asks for.
type: how-to
covers:
  - feature:XF:register-account
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Registering creates your account on a [board](../../concepts/board/index.md), which makes you a member. Most boards let you read as a guest (a visitor who isn't logged in) but ask you to register before you can post. Anyone can register while the board accepts new members.

## Before you start

You need an email address you can open, because most boards send you a link to confirm it. Each address can have only one account on a board.

If the board offers it, you can [register with a connected account](./log-in-with-a-connected-account.md), such as your Google account, and skip choosing a password.

## Steps

1. Select **Register** at the top of the page. If you don't see it on a narrow screen, select **Log in**, then **Register now**. If neither is there, the board isn't accepting new members.

2. Enter a **Username**. This is the name everyone sees beside your posts. It must be 3 to 25 characters long, unless the board has set other limits, and can't contain a comma or be an email address.

3. Enter your **Email** and a **Password**.

4. Fill in anything else the board asks for. Fields marked **Required** can't be left empty. You may see:

   - **Date of birth** or **Location**.
   - The board's own questions, called [custom fields](../../concepts/content/custom-fields.md).
   - **Verification**: a CAPTCHA, a short test that tells people from automated programs. Some boards use one that stays hidden unless it's needed.
   - **Receive news and updates from us by email**: select it only if you want this email. You can [change your choice later](../notifications/email-preferences.md).

5. If there's a checkbox to agree to the terms, the privacy policy or both, open the links, read them, then select the checkbox. You can't register without it.

6. Select **Register**. The button counts down for a few seconds before you can use it, which slows down automated programs.

If the form reports a problem, correct that field and try again. "Email addresses must be unique. The specified email address is already in use." means that you may already have an account: [reset your password](./reset-your-password.md) instead. If the board asks for your date of birth and you're under its minimum age, you see "Sorry, you are too young to create an account." and can't register.

## Check that it worked

You're logged in straight away, and a message tells you what happens next:

| Message starts | What to do |
| --- | --- |
| "Thanks for registering. In order to complete your registration, you must follow the link in the email" | [Confirm your email address](./confirm-your-email.md). |
| "Thanks for registering. Your registration must now be approved by an administrator." | [Wait for approval](./confirm-your-email.md#wait-for-approval). |
| "Thanks for registering. Your registration is now complete." | Nothing. You can start using your account. |

## Undo the change

You can't remove an account yourself, but you can ask the board to do it: see [Delete your account](./delete-your-account.md).

## Related

- [Log in and stay logged in](./log-in.md)
- [Edit your account details](../profiles/edit-your-account-details.md)
- [Set your avatar](../profiles/set-your-avatar.md)
- [Set up two-step verification](./two-step-verification.md): protect your new account
- [Configure registration](../../running/members/registration-and-login/configure-registration.md): for administrators, how to choose what the form asks for
