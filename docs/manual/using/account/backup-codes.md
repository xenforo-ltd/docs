---
title: Use two-step verification backup codes
description: View, save and regenerate single-use codes for when your usual second step is unavailable.
type: how-to
covers:
  - feature:XF:backup-codes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

Backup codes get you into your account when you can't use your usual [two-step verification](../../concepts/members/two-step-verification.md) method, for example because you've lost your phone. Every member who turns on two-step verification gets ten of them, and each one works once. Save them before you need them, because you have to be logged in to see them.

## Before you start

You need to have [set up two-step verification](./two-step-verification.md). The board creates the codes along with your first method. If that was a [passkey](./passkeys.md), it doesn't show them to you, so follow the steps below to save them.

## Steps

Save your codes now, so you can log in with one later or replace them.

### Save your codes

1. Select your username (on a narrow screen, your avatar) at the top of the page, then select **Password and security**.
2. Next to **Two-step verification**, select **Change**. If the board asks for your password, enter it and select **Confirm**.
3. Next to **Backup codes**, select **Manage**. Codes you've already used are crossed out.
4. Copy the others somewhere safe that you can reach without your phone, such as a password manager or a printed page.

### Log in with a code

1. Log in with your username and password as usual.
2. On the **Two-step verification required** page, select the **Backup codes** tab.
3. Enter one of your codes in **Backup code**. The spaces don't matter.
4. Select **Confirm**.

After several wrong codes within a few minutes, the board says "Your account has temporarily been locked due to failed login attempts." Wait a few minutes, then try again.

The board emails you each time a backup code is used. If you get that email and it wasn't you, [change your password](./change-your-password.md) and replace your codes straight away.

If you've lost your phone for good, [set up a new method](./two-step-verification.md) while you're logged in.

If you've lost your codes too, [contact the board](../getting-around/contact-the-board.md) and ask an administrator to turn off two-step verification for you. You don't need to be logged in to do that. Give your username, and use the email address on your account.

### Replace your codes

Do this if someone else may have seen your codes, or you're running out. The old codes stop working at once and can't be brought back.

1. Open your codes, as in [Save your codes](#save-your-codes).
2. Select **Generate new backup codes**, then **Confirm regeneration**.
3. Save the ten new codes, and throw away the old ones.

When you use your last code, the board creates ten new ones for you. It doesn't tell you, so open your codes and save the new set.

## Check that it worked

Compare your saved copy with the list on the board. They should match, apart from any codes that are crossed out.

## Related

- [Set up two-step verification](./two-step-verification.md): add a second method, so you rarely need a backup code
- [Manage trusted devices](./trusted-devices.md)
- [Turn off two-step for a member](../../running/members/users/turn-off-two-step-verification.md): for administrators
