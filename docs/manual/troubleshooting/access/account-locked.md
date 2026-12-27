---
title: An account is locked after failed logins
description: Why too many wrong passwords or codes lock an account, how long the lock lasts, and how to get back in sooner.
type: troubleshooting
covers:
  - troubleshooting:XF:account-locked
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

You try to log in and see "Your account has temporarily been locked due to failed login attempts." XenForo shows this to anyone who enters too many wrong passwords or verification codes, so that nobody can guess their way into an account. The lock ends by itself. A member can wait or reset their password; only the last two sections need an [administrator](../../concepts/groups-and-permissions/administrators.md).

This isn't the same as "Your account is currently security locked.", which an administrator sets. For that, see [Account security locks](../../concepts/members/security-locks.md).

## Before you start

Waiting and resetting your password need no special access. The last two sections need these [admin permissions](../../concepts/groups-and-permissions/administrators.md):

- **Manage options**, to show a CAPTCHA.
- **Manage users and moderators**, to check for a proxy.

## Wait for the lock to end

Stop trying, and wait. XenForo counts the mistakes made during the last few minutes, so the lock ends as the older ones drop out of the count:

| What was counted | Short lock | Long lock |
| --- | --- | --- |
| Wrong passwords for one account | Up to 5 minutes, after 4 | Up to 30 minutes, after 8 |
| Wrong passwords for any accounts, from one internet connection | Up to 5 minutes, after 8 | Up to 30 minutes, after 16 |
| Wrong [two-step verification](../../concepts/members/two-step-verification.md) codes for one account | Up to 1 minute, after 4 | Up to 5 minutes, after 8 |

Then log in again, carefully. An administrator can't end the lock early, because XenForo has no control for it.

Wrong passwords are counted separately for each internet connection, so you can log in sooner from a different one, such as your phone with Wi-Fi turned off. It also means that someone guessing your password from elsewhere doesn't lock you out.

Wrong codes are counted wherever they come from. If you're locked at the code step and didn't enter any wrong codes, someone else may know your password, so [change it](../../using/account/change-your-password.md).

## Reset the password

If you don't remember the password, waiting won't help.

1. On the board's login page, select **Forgot your password?**, and follow [Reset a lost password](../../using/account/reset-your-password.md).
2. Open the link in the email, and choose a new password.

This logs you in to the board straight away, even during a lock. If you use two-step verification, you still need a code, unless you've trusted this browser. The admin control panel has its own login, so wait for the lock to end there.

If the email doesn't arrive, an administrator can [set a new password for you](../../running/members/users/change-a-members-password.md), which works once the lock ends. If you're the only administrator, [reset it through the database](../../using/account/reset-your-password.md#if-youre-the-only-administrator-and-email-doesnt-work). The old password can't be brought back.

## Show a CAPTCHA instead of locking people out

If members are often locked out, you can ask them to pass a CAPTCHA, a test that's hard for automated programs, and let them keep trying. [Set up a CAPTCHA](../../running/spam-and-safety/spam/set-up-captcha.md) first and check that it works. Don't choose this setting without one.

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
2. Go to **Setup > Options > User options**.
3. Set **Login limit method** to **CAPTCHA**, then select **Save**.

Log out, then enter a wrong password four times. The login page should show the CAPTCHA. Some things still lock people out: the admin control panel login, [passkey](../../using/account/passkeys.md) logins, verification codes, and entering your password again when XenForo asks you to confirm it.

To undo the fix, set **Login limit method** back to **Lock out**.

## Check for a proxy if many people are locked out at once

This applies only to a self-hosted board, which runs on your own server. If your board is behind a proxy, a service that passes visitors' requests to your server, XenForo may see everyone as coming from the proxy's address. A few people's mistakes then lock out everyone. XenForo recognizes visitors behind Cloudflare by itself, but not behind other services.

1. In the admin control panel, go to **Users > Search for users**, open the accounts of a few members who live in different places, and select the **IP addresses** tab.
2. If they all have the same recent address, ask your host to pass the visitor's real address to PHP.

New logins should then have different addresses. To undo the fix, ask your host to reverse the change.

## If none of these fixed it

Note your XenForo version, when the lock started and whether it affects other people, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [You can't log in or stay logged in](./cannot-stay-logged-in.md): for any other message
- [Two-step verification locks out an admin](./admin-locked-out-two-step.md)
- [Turn off two-step for a member](../../running/members/users/turn-off-two-step-verification.md)
