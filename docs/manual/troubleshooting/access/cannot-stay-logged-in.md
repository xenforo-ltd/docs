---
title: You can't log in or stay logged in
description: Find out why the board refuses a login or keeps logging people out, from a mistyped name to cookie, address and cache settings.
type: troubleshooting
covers:
  - troubleshooting:XF:cannot-stay-logged-in
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The login page refuses your name or password, you log in and the next page treats you as a guest (a visitor who isn't logged in), or the [board](../../concepts/board/index.md) keeps logging you out. If it happens only to you, work through the first two sections. If it happens to everyone, an [administrator](../../concepts/groups-and-permissions/administrators.md) should start at [Use one address for the board](#use-one-address-for-the-board).

## Before you start

The first two sections need no special access. To change the board's address, you need the **Manage options** admin permission. The last two sections need access to the board's files on its server.

## Look up the message

A message on the login page tells you the cause:

| Message | What to do |
| --- | --- |
| "The requested user '`<name>`' could not be found." | Check the spelling of your username, or enter your email address instead. |
| "Incorrect password. Please try again." | Try again, then [reset your password](../../using/account/reset-your-password.md). |
| "Your account has temporarily been locked due to failed login attempts." | See [An account is locked after failed logins](./account-locked.md). |
| "The two-step verification value could not be confirmed. Please try again." | Wait for the next code, or use a [backup code](../../using/account/backup-codes.md). If you have neither, [contact the board](../../using/getting-around/contact-the-board.md) and ask an administrator to turn off two-step verification for you. If you're an administrator, see [Two-step verification locks out an admin](./admin-locked-out-two-step.md). |
| "Cookies are required to use this site. You must accept them to continue using the site." | Your browser didn't send the board's cookie. If only you see it, go to the next section. If everyone does, [check the cookie settings](#check-the-cookie-settings). |
| "Security error occurred. Please press back, refresh the page, and try again." | See ["Security error occurred" when submitting a form](./security-error.md). |
| "Your account does not have admin privileges." | Your account isn't an administrator, so it can't open the [admin control panel](../../running/system/admin-control-panel/index.md). |

## Allow cookies and select "Stay logged in"

XenForo recognizes you by cookies, small pieces of data that your browser stores. If the browser blocks them, you can't log in. If it deletes them, you're logged out.

1. In your browser's settings, allow cookies for the board's address. Check that neither the browser nor a privacy extension deletes them when you close the browser.
2. Log in again, with **Stay logged in** selected.

Close the browser, open it again and go to the board. You should still be logged in.

Without **Stay logged in**, a login ends when you close the browser, after four hours without opening a page, or when you move to a different network. With it, you stay logged in as long as you come back at least every 28 days, unless you change your password on another device. If you use [two-step verification](../../concepts/members/two-step-verification.md), also select **Trust this device for 30 days**, or the board asks for a code each time.

The admin control panel has no **Stay logged in** option, so you have to log in there more often.

## Use one address for the board

By default, a login works only at the address where you logged in. If your board opens both with and without `www`, or with both `http://` and `https://`, someone who follows a link to the other address can look logged out.

:::note[XenForo Cloud]
XenForo Cloud manages these options for you, so skip this section.
:::

Open each form of your board's address. If more than one stays in the address bar, make them all lead to the same one:

1. In the admin control panel, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
2. Go to **Setup > Options > Basic options**.
3. Check that **Board URL** is the address you want everyone to use, that it opens your board, and that it starts with `https://` if your board supports it.
4. Select **Enable board URL canonicalization**. XenForo then sends visitors from any other address to the board URL. If the board URL is wrong, [nobody can open the board](./wrong-board-url.md), but the admin control panel still works.
5. Select **Save**.

Open the other address again. You should end up at the board URL. People who logged in there may have to log in once more. To undo the fix, clear **Enable board URL canonicalization** and save.

## Check the cookie settings

This section and the next are only for self-hosted boards, which run on your own server. If nobody can log in, not even an administrator, a cookie setting in the board's `config.php` file may not match its address. Check this if you've moved the board to another domain or folder.

1. [Open `src/config.php`](../../installing/config/edit-config-php.md) and save a copy.
2. Look for lines that start `$config['cookie']`. If there aren't any, this isn't the cause.
3. Delete the lines for `path` and `domain`, so that XenForo uses its defaults.
4. If you have two XenForo boards on the same domain, give each its own [cookie prefix](../../installing/config/security.md), so that logging in to one doesn't log you out of the other.
5. Save the file.

Log in, then open another page. You should still be logged in. To undo the fix, put back the copy you saved.

## Check for a cache that loses logins

A [cache](../../concepts/system/caching.md) keeps data ready so that pages load faster. If your board keeps its login sessions (the record of who is logged in) in one, and the cache is unreachable, full or often emptied, people are logged out early.

1. In `src/config.php`, look for `$config['cache']['sessions']` and for lines that start `$config['cache']['context']['sessions']`. If there aren't any, sessions are in the database, and this isn't the cause.
2. Save a copy of the file, then delete those lines. Sessions go back to the database, and people who didn't select **Stay logged in** have to log in once more.

Log in and use the board for a while. You should stay logged in. To undo the fix, put back the copy you saved. [Cache settings in config.php](../../installing/config/cache.md) explains these settings.

A proxy or content delivery network (CDN), a service that sits between visitors and your server, can cause similar problems:

- If it stores whole pages, members may get a copy made for a guest. Set it to follow the `Cache-Control` header that XenForo sends.
- If it hides visitors' network addresses, XenForo may think a member has moved to another network, and end their login. See [Check for a proxy](./account-locked.md#check-for-a-proxy-if-many-people-are-locked-out-at-once).

## If none of these fixed it

Note your XenForo version, the exact message, the browser, and whether it affects everyone or one person, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Log in and stay logged in](../../using/account/log-in.md)
- [Log in to the admin control panel](../../running/system/admin-control-panel/log-in.md)
- [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md)
- [User states](../../concepts/members/user-states.md): when you can log in but can't do much
