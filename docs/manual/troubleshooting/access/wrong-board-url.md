---
title: The board redirects to the wrong address
description: Get back into a board that sends every visitor to a wrong address or redirects forever, and correct its Board URL.
type: troubleshooting
covers:
  - troubleshooting:XF:wrong-board-url
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

You open your [board](../../concepts/board/index.md) and your browser goes to a different address, which may not work, or stops with an error about too many redirects. Two [options](../../concepts/board/options.md) can cause this together. **Board URL** holds the board's address, and **Enable board URL canonicalization** sends anyone who arrives at another address to that one. If **Board URL** is wrong, nobody can reach the board.

The [admin control panel](../../running/system/admin-control-panel/index.md) isn't redirected, so an [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Manage options** admin permission can fix this there.

:::note[XenForo Cloud]
On XenForo Cloud, XenForo manages both options, so you can't change them. To use a different address, or to check one that isn't working, see [Connect your own domain to a Cloud site](../../xenforo-cloud/subscription/connect-your-own-domain.md).
:::

## Correct the Board URL

1. In your browser, enter the address where the board should be, followed by `/admin.php`, such as `https://example.com/community/admin.php`. If this is redirected too, go to [Check for a redirect outside XenForo](#check-for-a-redirect-outside-xenforo).
2. Log in with your password. A [passkey](../../using/account/passkeys.md) doesn't work while **Board URL** has the wrong domain. If you use a passkey for [two-step verification](../../concepts/members/two-step-verification.md), use a [backup code](../../using/account/backup-codes.md) instead.
3. Go to **Setup > Options > Basic options**.
4. Compare **Board URL** with the address in your browser. Check for `http` instead of `https`, a missing or extra `www`, the wrong folder, and typing mistakes. The text below the box suggests the address you're using now.
5. Note the old value, then enter the correct address, without `/admin.php` and without a `/` at the end.
6. Select **Save**.

To check, open the board in a private browser window and select a few links. The start of the address shouldn't change. To undo the fix, enter the value you noted.

## Turn off the redirect

If **Board URL** is right but your browser still reports too many redirects, XenForo and your server disagree about the address. There are two common reasons:

- Your server, or a service in front of it, redirects the other way. For example, it removes `www` while **Board URL** includes it.
- A proxy or content delivery network (CDN) in front of your server handles `https`, and XenForo sees each visit as `http`.

Turn off XenForo's redirect to open the board again, then deal with the cause:

1. Go to **Setup > Options > Basic options**.
2. If you can't see **Enable board URL canonicalization**, [show the advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
3. Clear **Enable board URL canonicalization**, then select **Save**. The board should now open.
4. If your server redirects to a different form of the address, choose one form. Use it in **Board URL** and in the server's redirect.
5. If a proxy or CDN handles `https`, ask your host to make it send the `X-Forwarded-Proto` header with the value `https`. XenForo uses this to recognize a secure visit.

You can leave the option off, and it's off on a new board. To undo the fix, select it again and save, then check the board in a private window straight away.

## Check for a redirect outside XenForo

XenForo's option never redirects `admin.php`. If that address is redirected as well, the redirect comes from somewhere else:

- the web server's settings, such as `Redirect` or `RewriteRule` lines in an `.htaccess` file, or `return` lines in nginx
- your domain's forwarding settings, where you manage the domain
- a CDN's redirect rules.

Keep a copy of any setting before you change it, so that you can put it back. If you don't manage these yourself, ask your host. The fix has worked when the admin control panel opens at the right address.

## If none of these fixed it

Note the address you enter, the address you end up at, the value of **Board URL** and your XenForo version. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md): everything to update when the address changes
- [Set the board title and URL](../../running/system/board-settings/set-the-board-title-and-url.md)
- [Friendly URLs return "not found"](./friendly-urls-not-found.md)
- [You can't log in or stay logged in](./cannot-stay-logged-in.md)
